// @vitest-environment happy-dom
import ManualData from '../../../js/data/manual.js'
import manager from '../helper/manager.js'

describe('ManualData', () => {
	test('constructor', () => {
		const data = new ManualData(manager())
		expect(data._x).toHaveLength(300)
	})

	test('avail task', () => {
		const data = new ManualData(manager())

		expect(data.availTask).toEqual([
			'CT',
			'CF',
			'SC',
			'RG',
			'IN',
			'RL',
			'AD',
			'DR',
			'FS',
			'DE',
			'GR',
			'SM',
			'TP',
			'CP',
		])
	})

	test('dimension', () => {
		const data = new ManualData(manager())

		expect(data.dimension).toBe(2)
	})

	test('domain', () => {
		const data = new ManualData(manager())

		expect(data.domain).toEqual([
			[0, 0.96],
			[0, 0.5],
		])
	})

	test('range', () => {
		const data = new ManualData(manager())

		expect(data.range).toEqual([1, 3])
	})

	test('indexRange', () => {
		const data = new ManualData(manager())

		expect(data.indexRange).toEqual([Infinity, -Infinity])
	})

	test('length', () => {
		const data = new ManualData(manager())

		expect(data.length).toBe(300)
	})

	test('columnNames', () => {
		const data = new ManualData(manager())

		expect(data.columnNames).toEqual(['0', '1'])
	})

	test('x', () => {
		const data = new ManualData(manager())

		expect(data.x).toHaveLength(300)
	})

	test('originalX', () => {
		const data = new ManualData(manager())

		expect(data.originalX).toHaveLength(300)
	})

	test('y', () => {
		const data = new ManualData(manager())

		expect(data.y).toHaveLength(300)
	})

	test('originalY', () => {
		const data = new ManualData(manager())

		expect(data.originalY).toHaveLength(300)
	})

	test('index', () => {
		const data = new ManualData(manager())

		expect(data.index).toBeNull()
	})

	test('labels', () => {
		const data = new ManualData(manager())

		expect(data.labels).toHaveLength(300)
	})

	test('get params', () => {
		const data = new ManualData(manager())

		expect(data.params).toEqual({ dimension: 2 })
	})

	test('terminate', () => {
		const data = new ManualData(manager())

		expect(() => data.terminate()).not.toThrow()
	})
})
