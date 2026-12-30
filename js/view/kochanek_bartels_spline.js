import KochanekBartelsSpline from '../../lib/model/kochanek_bartels_spline.js'
import Controller from '../controller.js'

export default function (platform) {
	platform.setting.ml.usage = 'Click and add data point. Then, click "Calculate".'
	platform.setting.ml.require = { dimension: 1 }
	platform.setting.ml.reference = {
		title: 'Kochanek–Bartels spline (Wikipedia)',
		url: 'https://en.wikipedia.org/wiki/Kochanek%E2%80%93Bartels_spline',
	}
	const controller = new Controller(platform)
	const calc = () => {
		const model = new KochanekBartelsSpline(t.value, b.value, c.value)
		model.fit(
			platform.trainInput.map(v => v[0]),
			platform.trainOutput.map(v => v[0])
		)
		const pred = model.predict(platform.testInput(1).map(v => v[0]))
		platform.testResult(pred)
	}

	const t = controller.input.number({ label: 'tension', min: -1, max: 1, step: 0.1, value: 0 }).on('change', calc)
	const b = controller.input.number({ label: 'bias', min: -1, max: 1, step: 0.1, value: 0 }).on('change', calc)
	const c = controller.input.number({ label: 'continuity', min: -1, max: 1, step: 0.1, value: 0 }).on('change', calc)
	controller.input.button('Calculate').on('click', calc)
}
