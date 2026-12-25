import VarianceThresholdFeatureSelection from '../../lib/model/variance_threshold.js'
import Controller from '../controller.js'

export default function (platform) {
	platform.setting.ml.usage = 'Click and add data point. Next, click "Fit" button.'
	const controller = new Controller(platform)
	const calc = () => {
		const model = new VarianceThresholdFeatureSelection(t.value)
		model.fit(platform.trainInput)
		const y = model.predict(platform.trainInput)
		if (y[0].length > 0) {
			platform.trainResult = y
		} else {
			platform.trainResult = y.map(() => [0])
		}
	}
	const t = controller.input.number({ label: 't', min: 0, max: 10, step: 0.01, value: 0.01 }).on('change', calc)
	controller.input.button('Fit').on('click', calc)
}
