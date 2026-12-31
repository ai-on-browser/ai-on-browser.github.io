import { rmse } from '../../../lib/evaluate/regression.js'
import CubicHermiteSpline from '../../../lib/model/cubic_hermite_spline.js'
import Matrix from '../../../lib/util/matrix.js'

describe('interpolation', () => {
	test('default', () => {
		const model = new CubicHermiteSpline(0, 0)
		const x = Matrix.random(50, 1, -2, 2).value
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = Math.sin(x[i])
		}
		model.fit(x, t)

		const y = model.predict(x)
		expect(y).toHaveLength(x.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(t[i])
		}

		const x0 = Matrix.random(100, 1, -2, 2).value
		const y0 = model.predict(x0)
		const err = rmse(y0, x0.map(Math.sin))
		expect(err).toBeLessThan(0.1)
	})

	test('predict second largest value', () => {
		const model = new CubicHermiteSpline(0, 0)
		const x = [0, 2]
		const t = [0, 1]
		model.fit(x, t)

		const y = model.predict([1])
		expect(y[0]).toBeCloseTo(0.5)
	})

	test('line', () => {
		const model = new CubicHermiteSpline(0, 0)
		const x = [-1, 0, 1]
		const t = [1, 2, 3]
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 2 - 1
		}
		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(x0[i] + 2)
		}
	})
})
