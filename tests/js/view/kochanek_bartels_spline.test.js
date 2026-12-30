// @vitest-environment happy-dom
import kochanekBartelsSplineView from '../../../js/view/kochanek_bartels_spline.js'
import createManager from '../helper/manager.js'

describe('kochanekBartelsSplineView', () => {
	test('interpolation', async () => {
		const { promise, resolve } = Promise.withResolvers()
		const mng = createManager({
			task: 'IN',
			trainInput: [[0], [1], [2]],
			trainOutput: [[0], [1], [2]],
			testInput: () => [[0]],
			testResult: resolve,
		})
		kochanekBartelsSplineView(mng.platform)

		const elm = mng.setting.ml.configElement.node()
		const calcButton = elm.querySelector('input[type=button]')
		expect(calcButton.value).toBe('Calculate')

		calcButton.click()
		const pred = await promise
		expect(pred[0]).toBeCloseTo(0)
	})
})
