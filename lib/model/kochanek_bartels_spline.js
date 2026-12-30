const cubicHermiteSpline = (p0, p1, m0, m1, t) => {
	const h00 = 2 * t ** 3 - 3 * t ** 2 + 1
	const h10 = t ** 3 - 2 * t ** 2 + t
	const h01 = -2 * t ** 3 + 3 * t ** 2
	const h11 = t ** 3 - t ** 2
	return h00 * p0 + h10 * m0 + h01 * p1 + h11 * m1
}

/**
 * Kochanek Bartels spline
 */
export default class KochanekBartelsSpline {
	// https://en.wikipedia.org/wiki/Kochanek%E2%80%93Bartels_spline
	/**
	 * @param {number} t Tension factor
	 * @param {number} b Bias factor
	 * @param {number} c Continuity factor
	 */
	constructor(t, b, c) {
		this._t = t
		this._b = b
		this._c = c
	}

	/**
	 * Fit model parameters.
	 * @param {number[]} x Training data
	 * @param {number[]} y Target values
	 */
	fit(x, y) {
		const n = x.length
		const d = x.map((v, i) => [v, y[i]])
		d.sort((a, b) => a[0] - b[0])
		this._x = d.map(v => v[0])
		this._y = d.map(v => v[1])

		const dsa0 = ((1 - this._t) * (1 + this._b) * (1 - this._c)) / 2
		const dsa1 = ((1 - this._t) * (1 - this._b) * (1 + this._c)) / 2
		const dda0 = ((1 - this._t) * (1 + this._b) * (1 + this._c)) / 2
		const dda1 = ((1 - this._t) * (1 - this._b) * (1 - this._c)) / 2

		this._ds = []
		this._dd = []
		for (let i = 0; i < n; i++) {
			const p0 = i > 0 ? this._y[i - 1] : 2 * this._y[0] - this._y[1]
			const p1 = this._y[i]
			const p2 = i < n - 1 ? this._y[i + 1] : 2 * this._y[i] - this._y[i - 1]
			this._ds[i] = dsa0 * (p1 - p0) + dsa1 * (p2 - p1)
			this._dd[i] = dda0 * (p1 - p0) + dda1 * (p2 - p1)
		}
	}

	/**
	 * Returns predicted interpolated values.
	 * @param {number[]} target Sample data
	 * @returns {number[]} Predicted values
	 */
	predict(target) {
		const n = this._x.length
		return target.map(t => {
			if (t <= this._x[0]) {
				return this._y[0]
			} else if (t >= this._x[n - 1]) {
				return this._y[n - 1]
			}
			for (let i = 1; i < n; i++) {
				if (t <= this._x[i]) {
					const p = (t - this._x[i - 1]) / (this._x[i] - this._x[i - 1])
					return cubicHermiteSpline(this._y[i - 1], this._y[i], this._dd[i - 1], this._ds[i], p)
				}
			}
			return this._y[n - 1]
		})
	}
}
