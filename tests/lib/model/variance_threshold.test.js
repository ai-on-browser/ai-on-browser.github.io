import VarianceThresholdFeatureSelection from '../../../lib/model/variance_threshold.js'
import Matrix from '../../../lib/util/matrix.js'

describe('feature selection', () => {
	test('threshold', () => {
		const model = new VarianceThresholdFeatureSelection(1.0)
		const x = Matrix.randn(500, 8, 0, Matrix.diag([4, 0.1, 8, 0.4, 0.2, 5, 0.5, 0.3])).toArray()
		const slct = [0, 2, 5]

		model.fit(x)
		const y = model.predict(x)
		expect(y[0]).toHaveLength(3)

		const idx = []
		for (let i = 0; i < y[0].length; i++) {
			for (let j = 0; j < slct.length; j++) {
				if (y[0][i] === x[0][slct[j]]) {
					idx[i] = slct[j]
				}
			}
			expect(idx[i]).toBeDefined()
		}

		for (let i = 0; i < x.length; i++) {
			for (let k = 0; k < idx.length; k++) {
				expect(y[i][k]).toBe(x[i][idx[k]])
			}
		}
	})
})
