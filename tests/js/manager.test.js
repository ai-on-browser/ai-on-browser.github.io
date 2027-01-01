// @vitest-environment happy-dom
import AIManager from '../../js/manager.js'
import createManager from './helper/manager.js'

describe('setModel', () => {
	test('duplicate call', async () => {
		const mng = createManager()
		const manager = new AIManager(mng.platform.setting)

		const p1 = manager.setModel('ridge')
		const p2 = manager.setModel('lasso')
		await Promise.all([p1, p2])

		const elm = mng.setting.ml.configElement.node()
		expect(elm.querySelectorAll('input')).toHaveLength(3)
	})
})
