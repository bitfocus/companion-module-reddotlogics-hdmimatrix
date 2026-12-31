export const DEFAULT_PORT = 23

/** The ids are the number of inputs and outputs */
const MODELS = [
	{ id: '16', label: 'RDL MX4k1616' },
	{ id: '8', label: 'RDL MX4K88' },
]

export function getConfigFields() {
	return [
		{
			type: 'dropdown',
			id: 'model',
			label: 'Matrix model',
			width: 12,
			default: MODELS[0].id,
			choices: MODELS,
			disableAutoExpression: true,
		},
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the matrix',
			width: 6,
			default: '192.168.1.100',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 6,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
	]
}
