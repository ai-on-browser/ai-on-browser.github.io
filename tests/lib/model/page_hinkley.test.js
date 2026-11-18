import PageHinkley from '../../../lib/model/page_hinkley.js'
import Matrix from '../../../lib/util/matrix.js'

test('change point detection', () => {
	const model = new PageHinkley()
	const n = 50
	const x = Matrix.concat(Matrix.random(n, 1, 0, 1), Matrix.random(n, 1, 3, 4)).value
	const threshold = 5
	const p = model.predict(x).map(v => v > threshold)

	for (let i = 0; i < n; i++) {
		expect(p[i]).toBeFalsy()
	}
	let tailCount = 0
	for (let i = n; i < p.length; i++) {
		if (p[i]) {
			tailCount++
		}
	}
	expect(tailCount / n).toBeGreaterThan(0.9)
})
