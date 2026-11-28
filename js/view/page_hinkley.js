import PageHinkley from '../../lib/model/page_hinkley.js'
import Controller from '../controller.js'

export default function (platform) {
	platform.setting.ml.usage = 'Click and add data point. Then, click "Calculate".'
	platform.setting.ml.require = { dimension: 1 }
	const controller = new Controller(platform)

	const calc = () => {
		const model = new PageHinkley(delta.value)
		const pred = model.predict(platform.trainInput.map(v => v[0]))
		console.log(pred)
		platform.trainResult = pred
		platform.threshold = threshold.value
	}

	const delta = controller.input
		.number({ label: ' delta = ', min: 0, max: 10, step: 0.1, value: 0 })
		.on('change', calc)
	const threshold = controller.input
		.number({ label: ' threshold = ', min: 0, max: 100, step: 0.1, value: 1 })
		.on('change', calc)
	controller.input.button('Calculate').on('click', calc)
}
