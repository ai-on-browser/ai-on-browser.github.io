// happy-dom throws an exception when a non-string value like a number is assigned to innerText
const { get, set } = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'innerText')
Object.defineProperty(HTMLElement.prototype, 'innerText', {
	configurable: true,
	get,
	set(value) {
		set.call(this, String(value ?? ''))
	},
})

export default ({ task, trainInput, trainOutput, testInput = () => [[0, 0]], testResult = () => {} } = {}) => {
	let mlElm = null
	let dataElm = null
	let taskElm = null
	const renderElm = {}
	let svgElm = null

	const manager = {
		_terminateFunction: [],
		setting: {
			data: {
				get configElement() {
					if (!dataElm) {
						dataElm = document.createElement('div')
					}
					return dataElm
				},
			},
			task: {
				get configElement() {
					if (!taskElm) {
						taskElm = document.createElement('div')
					}
					return taskElm
				},
			},
			ml: {
				configElement: {
					node: () => {
						if (!mlElm) {
							mlElm = document.createElement('div')
						}
						return mlElm
					},
				},
			},
			render: {
				addItem: name => {
					renderElm[name] = document.createElement('div')
					return renderElm[name]
				},
			},
		},
		platform: {
			get _manager() {
				return manager
			},
			get task() {
				return task
			},
			get setting() {
				return manager.setting
			},
			get svg() {
				if (!svgElm) {
					svgElm = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
				}
				return svgElm
			},
			trainInput,
			trainOutput,
			testInput,
			testResult,
			_renderer: [{ padding: null }],
			init: () => {},
			render: () => {},
		},
		onReady: cb => {
			cb()
		},
	}
	return manager
}
