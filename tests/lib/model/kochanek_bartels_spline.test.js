import { rmse } from '../../../lib/evaluate/regression.js'
import KochanekBartelsSpline from '../../../lib/model/kochanek_bartels_spline.js'

describe('interpolation', () => {
	test('all 0', () => {
		const model = new KochanekBartelsSpline(0, 0, 0)
		const x = []
		for (let i = 0; i < 50; i++) {
			x[i] = Math.random() * 4 - 2
		}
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

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 4 - 2
		}
		const y0 = model.predict(x0)
		const err = rmse(y0, x0.map(Math.sin))
		expect(err).toBeLessThan(0.1)
	})

	test('all 1', () => {
		const model = new KochanekBartelsSpline(1, 1, 1)
		const x = []
		for (let i = 0; i < 50; i++) {
			x[i] = i / 10
		}
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = Math.sin(x[i])
		}
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < x.length - 1; i++) {
			x0[i] = (x[i] + x[i + 1]) / 2
		}
		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo((t[i] + t[i + 1]) / 2)
		}
	})

	test('all -1', () => {
		const model = new KochanekBartelsSpline(-1, -1, -1)
		const x = []
		for (let i = 0; i < 50; i++) {
			x[i] = i / 10
		}
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = Math.sin(x[i])
		}
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < x.length - 1; i++) {
			x0[i] = (x[i] + x[i + 1]) / 2
		}
		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(t[i + 1])
		}
	})

	test('linear', () => {
		const model = new KochanekBartelsSpline(0, 0, -1)
		const x = [0, 1, 2, 3, 4]
		const t = [0, 1, 1, -1, 0]
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 4
		}

		const lerp = v => {
			const h0 = Math.floor(v)
			if (h0 === v) return t[v]
			return t[h0] + (t[h0 + 1] - t[h0]) * (v - h0)
		}

		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(lerp(x0[i]))
		}
	})

	test('negative b', () => {
		const ten = Math.random() * 2 - 1
		const bias = Math.random() * 2 - 1
		const con = Math.random() * 2 - 1
		const x = []
		for (let i = 0; i < 50; i++) {
			x[i] = Math.random() * 4 - 2
		}
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = Math.sin(x[i])
		}
		const model1 = new KochanekBartelsSpline(ten, bias, con)
		model1.fit(x, t)
		const model2 = new KochanekBartelsSpline(ten, -bias, con)
		model2.fit(
			x.map(v => -v),
			t
		)

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 4 - 2
		}
		const y1 = model1.predict(x0)
		const y2 = model2.predict(x0.map(v => -v))
		for (let i = 0; i < y1.length; i++) {
			expect(y1[i]).toBeCloseTo(y2[i])
		}
	})

	test('line', () => {
		const model = new KochanekBartelsSpline(0, 0, 0)
		const x = [-1, 0, 1]
		const t = [-1, 0, 1]
		model.fit(x, t)

		const x0 = []
		for (let i = 0; i < 100; i++) {
			x0[i] = Math.random() * 2 - 1
		}
		const y = model.predict(x0)
		expect(y).toHaveLength(x0.length)
		for (let i = 0; i < y.length; i++) {
			expect(y[i]).toBeCloseTo(x0[i])
		}
	})
})
