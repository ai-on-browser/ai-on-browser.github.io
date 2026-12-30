import { getPage } from '../helper/browser'

describe('interpolation', () => {
	/** @type {Awaited<ReturnType<getPage>>} */
	let page
	beforeEach(async () => {
		page = await getPage()
		const taskSelectBox = page.locator('#ml_selector dl:first-child dd:nth-child(5) select')
		await taskSelectBox.selectOption('IN')
		const modelSelectBox = page.locator('#ml_selector .model_selection #mlDisp')
		await modelSelectBox.selectOption('kochanek_bartels_spline')
	})

	afterEach(async () => {
		await page?.close()
	})

	test('initialize', async () => {
		const methodMenu = page.locator('#ml_selector #method_menu')
		const buttons = methodMenu.locator('.buttons')

		const t = buttons.locator('input:nth-of-type(1)')
		await expect(t.inputValue()).resolves.toBe('0')
		const b = buttons.locator('input:nth-of-type(2)')
		await expect(b.inputValue()).resolves.toBe('0')
		const c = buttons.locator('input:nth-of-type(3)')
		await expect(c.inputValue()).resolves.toBe('0')
	})
})
