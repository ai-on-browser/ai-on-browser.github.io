import { accuracy } from '../../../lib/evaluate/classification.js'
import { rmse } from '../../../lib/evaluate/regression.js'
import Bagging from '../../../lib/model/bagging.js'
import Matrix from '../../../lib/util/matrix.js'

class LeastSquares {
	constructor(round = false) {
		this._round = round
	}

	fit(x, y) {
		x = Matrix.fromArray(x)
		y = Matrix.fromArray(y)
		this._shift = x.mean(0)
		x.sub(this._shift)

		this._w = x.tDot(x).solve(x.tDot(y))
		y.sub(x.dot(this._w))
		this._b = y.mean(0)
	}

	predict(x) {
		x = Matrix.fromArray(x)
		x.sub(this._shift)
		const p = x.dot(this._w)
		p.add(this._b)
		if (this._round) {
			p.map(Math.round)
		}
		return p.toArray()
	}
}

describe('regression', () => {
	test('default', () => {
		const model = new Bagging(() => new LeastSquares(), 10)
		const x = Matrix.random(20, 10, -2, 2).toArray()
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = [x[i][0] + x[i][1] + (Math.random() - 0.5) / 10]
		}
		model.init(x, t)
		for (let i = 0; i < 20; i++) {
			model.fit()
		}
		expect(model.size).toBe(10)
		const y = model.predict(x)
		const err = rmse(y, t)[0]
		expect(err).toBeLessThan(0.5)
	})
})

describe('classification', () => {
	test('default', () => {
		const model = new Bagging(() => new LeastSquares(true), 10, 'mode')
		const x = Matrix.random(20, 10, -2, 2).toArray()
		const t = []
		for (let i = 0; i < x.length; i++) {
			t[i] = [x[i][0] + x[i][1] + (Math.random() - 0.5) < 0 ? -1 : 1]
		}
		model.init(x, t)
		for (let i = 0; i < 20; i++) {
			model.fit()
		}
		expect(model.size).toBe(10)
		const y = model.predict(x)
		const acc = accuracy(
			y.map(v => v[0]),
			t.map(t => t[0])
		)
		console.log(acc)
		// expect(err).toBeLessThan(0.5)
	})
})
