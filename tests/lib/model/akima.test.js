import { rmse } from '../../../lib/evaluate/regression.js'
import AkimaInterpolation from '../../../lib/model/akima.js'
import Matrix from '../../../lib/util/matrix.js'

describe('interpolation', () => {
	test.each([undefined, true, false])('%j', modify => {
		const model = new AkimaInterpolation(modify)
		const x = Matrix.random(20, 1, -2, 2).value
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
		expect(err).toBeLessThan(0.2)
	})

	test.each([true, false])('line %j', modify => {
		const model = new AkimaInterpolation(modify)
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

	test.each([true, false])('const %j', modify => {
		const model = new AkimaInterpolation(modify)
		const x = [-1, 0, 1]
		const t = [1, 1, 1]
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 2 - 1
		}
		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(1)
		}
	})
})
