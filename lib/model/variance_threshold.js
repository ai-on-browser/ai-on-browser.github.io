/**
 * Variance threshold feature selector
 */
export default class VarianceThresholdFeatureSelection {
	// https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.VarianceThreshold.html
	/**
	 * @param {number} t Threshold
	 */
	constructor(t) {
		this._t = t
	}

	/**
	 * Fit model.
	 * @param {Array<Array<number>>} x Training data
	 */
	fit(x) {
		const n = x.length
		const d = x[0].length
		this._vars = []
		for (let j = 0; j < d; j++) {
			let v = 0
			let v2 = 0
			for (let i = 0; i < n; i++) {
				v += x[i][j]
				v2 += x[i][j] ** 2
			}
			this._vars[j] = [v2 / n - (v / n) ** 2, j]
		}
		this._vars.sort((a, b) => b[0] - a[0])

		this._targets = []
		for (let j = 0; j < this._vars.length; j++) {
			if (this._vars[j][0] <= this._t) {
				break
			}
			this._targets.push(this._vars[j][1])
		}
	}

	/**
	 * Returns feature selected values.
	 * @param {Array<Array<number>>} x Sample data
	 * @returns {Array<Array<number>>} Predicted values
	 */
	predict(x) {
		return x.map(d => this._targets.map(i => d[i]))
	}
}
