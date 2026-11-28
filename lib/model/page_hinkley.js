/**
 * Page-Hinkley
 */
export default class PageHinkley {
	// https://www.geeksforgeeks.org/artificial-intelligence/page-hinkley-method/
	/**
	 * @param {number} delta A small positive value (tolerance) to prevent overreacting to small fluctuations
	 */
	constructor(delta = 0.5) {
		this._d = delta
	}

	/**
	 * Returns changepoint degrees.
	 * @param {number[]} x Training data
	 * @returns {number[]} Predicted values
	 */
	predict(x) {
		const n = x.length

		let s = 0
		let mc = 0
		let Mc = Infinity
		const p = []
		for (let t = 0; t < n; t++) {
			s += x[t]
			const dev = x[t] - s / (t + 1) - this._d
			mc += dev
			Mc = Math.min(Mc, mc)

			const ph = mc - Mc
			p.push(ph)
		}
		return p
	}
}
