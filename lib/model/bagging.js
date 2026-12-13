/**
 * @typedef {object} SubModel
 * @property {function(Array<Array<number>>, Array<Array<number>>): void} fit Fit model
 * @property {function(Array<Array<number>>): Array<Array<number>>} predict Returns predicted values
 */
/**
 * Bootstrap aggregating
 */
export default class Bagging {
	// https://en.wikipedia.org/wiki/Bootstrap_aggregating
	/**
	 * @param {() => SubModel} model Function to generate the model
	 * @param {number} size Number of models
	 * @param {'mean' | 'mode'} [aggregate] Aggregate method
	 * @param {number} [sr] Sampling rate
	 */
	constructor(model, size, aggregate = 'mean', sr = 0.8) {
		this._model = model
		this._submodels = []
		for (let i = 0; i < size; i++) {
			this._submodels[i] = model()
		}
		this._agg = aggregate
		this._sr = sr
	}

	/**
	 * Number of submodels
	 * @type {number}
	 */
	get size() {
		return this._submodels.length
	}

	_sample(n) {
		const arr = Array.from({ length: n }, (_, i) => i)
		for (let i = n - 1; i > 0; i--) {
			const r = Math.floor(Math.random() * (i + 1))
			;[arr[i], arr[r]] = [arr[r], arr[i]]
		}
		return arr.slice(0, Math.ceil(n * this._sr))
	}

	/**
	 * Initialize model.
	 * @param {Array<Array<number>>} x Training data
	 * @param {Array<Array<*>>} y Target values
	 */
	init(x, y) {
		this._x = x
		this._y = y.map(v => v.concat())
		this._idx = []
		for (let i = 0; i < this._submodels.length; i++) {
			this._idx[i] = this._sample(this._x.length)
		}
	}

	/**
	 * Fit model.
	 */
	fit() {
		for (let i = 0; i < this._submodels.length; i++) {
			this._submodels[i].fit(
				this._idx[i].map(v => this._x[v]),
				this._idx[i].map(v => this._y[v])
			)
		}
	}

	/**
	 * Returns predicted values.
	 * @param {Array<Array<number>>} x Sample data
	 * @returns {Array<Array<*>>} Predicted values
	 */
	predict(x) {
		const ps = this._submodels.map(t => t.predict(x))
		const p = Array.from(x, () => [])
		for (let i = 0; i < ps[0].length; i++) {
			for (let j = 0; j < ps[0][i].length; j++) {
				if (this._agg === 'mean') {
					let s = 0
					for (let k = 0; k < ps.length; k++) {
						s += ps[k][i][j]
					}
					p[i][j] = s / ps.length
				} else {
					const clss = {}
					let max_c = 0
					let max_k = null
					for (let k = 0; k < ps.length; k++) {
						const cat = ps[k][i][j]
						if (!clss[cat]) {
							clss[cat] = 0
						}
						clss[cat] += 1
						if (max_c < clss[cat]) {
							max_k = cat
							max_c = clss[cat]
						}
					}
					p[i][j] = max_k
				}
			}
		}
		return p
	}
}
