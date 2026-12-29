// @vitest-environment happy-dom
import leastSquareView from '../../../js/view/least_square.js'
import createManager from '../helper/manager.js'

describe('LeastSquareView', () => {
	test('regression', async () => {
		const { promise, resolve } = Promise.withResolvers()
		const mng = createManager({
			task: 'RG',
			trainInput: [
				[0, 1],
				[1, 0],
				[2, 2],
			],
			trainOutput: [[0], [0], [1]],
			testInput: () => [[0, 1]],
			testResult: resolve,
		})
		leastSquareView(mng.platform)

		const elm = mng.setting.ml.configElement.node()
		const fitButton = elm.querySelector('input')
		expect(fitButton.value).toBe('Fit')

		fitButton.click()
		const pred = await promise
		expect(pred[0][0]).toBeCloseTo(0)
	})

	test('classification', async () => {
		const { promise, resolve } = Promise.withResolvers()
		const mng = createManager({
			task: 'CF',
			trainInput: [
				[0, 1],
				[1, 0],
				[2, 2],
			],
			trainOutput: [[0], [0], [1]],
			testInput: () => [[0, 1]],
			testResult: resolve,
		})
		leastSquareView(mng.platform)

		const elm = mng.setting.ml.configElement.node()
		const methods = elm.querySelector('select')
		expect(methods.value).toBe('oneone')
		const fitButton = elm.querySelector('input')
		expect(fitButton.value).toBe('Fit')

		fitButton.click()
		const pred = await promise
		expect(pred[0]).toBeCloseTo(0)
	})
})
