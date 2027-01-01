// @vitest-environment happy-dom
import createManager from './helper/manager.js'

let AIManager
beforeEach(async () => {
    // Import dynamically to reset inner loaded modules
    AIManager = (await import('../../js/manager.js')).default
})

afterEach(() => {
    vi.resetModules() 
})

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

	test('duplicate call (same)', async () => {
		const mng = createManager()
		const manager = new AIManager(mng.platform.setting)

		const p1 = manager.setModel('lasso')
		const p2 = manager.setModel('lasso')
		await Promise.all([p1, p2])

		const elm = mng.setting.ml.configElement.node()
		expect(elm.querySelectorAll('input')).toHaveLength(3)
	})
})
