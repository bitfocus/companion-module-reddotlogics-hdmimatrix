const EDIDS = [
	'1080p @60, Stereo Audio 2.0',
	'1080p @60, Dolby/DTS 5.1',
	'1080p @60, HD Audio 7.1',
	'1080i, Stereo Audio 2.0',
	'1080i, Dolby/DTS 5.1',
	'1080i, HD Audio 7.1',
	'3D, Stereo Audio 2.0',
	'3D, Dolby/DTS 5.1',
	'3D, HD Audio 7.1',
	'4K @30 4:4:4, Stereo Audio 2.0',
	'4K @30 4:4:4, Dolby/DTS 5.1',
	'4K @30 4:4:4, HD Audio 7.1',
	'4K @60 4:2:0, Stereo Audio 2.0',
	'4K @60 4:2:0, Dolby/DTS 5.1',
	'4K @60 4:2:0, HD Audio 7.1',
	'4K @60 4:4:4, Stereo Audio 2.0',
	'4K @60 4:4:4, Dolby/DTS 5.1',
	'4K @60 4:4:4, HD Audio 7.1',
	'4K @60 4:4:4, Stereo Audio 2.0 HDR',
	'4K @60 4:4:4, Dolby/DTS 5.1 HDR',
	'4K @60 4:4:4, HD Audio 7.1 HDR',
	'User 1',
	'User 2',
]

const toChoices = (labels) => labels.map((label, i) => ({ id: String(i + 1), label }))
const numbered = (label, count) => Array.from({ length: count }, (_, i) => `${label} ${i + 1}`)
const dropdown = (id, label, choices, initial = choices[0].id) => ({
	type: 'dropdown',
	id,
	label,
	default: initial,
	choices,
})

/** @param {number} size the number of inputs and outputs */
export function getActions(instance, size) {
	const inputs = toChoices(numbered('Input', size))
	const outputs = toChoices(numbered('Output', size))
	const edids = toChoices([...EDIDS, ...numbered('Copy from HDMI output', size)])
	const preset = dropdown('preset', 'Preset', toChoices(numbered('Preset', 8)))

	const action = (name, options, command) => ({
		name,
		options,
		callback: ({ options: values }) => instance.device?.send(command(values)),
	})

	return {
		route: action(
			'Route input to output',
			[dropdown('input', 'Input', inputs), dropdown('output', 'Output', outputs)],
			({ input, output }) => `s in ${input} av out ${output}!`,
		),
		preset_recall: action('Recall Preset', [preset], ({ preset }) => `s recall preset ${preset}!`),
		preset_save: action('Save Preset', [preset], ({ preset }) => `s save preset ${preset}!`),
		set_edid: action(
			'Change EDID',
			[
				dropdown('select_input', 'Input', [{ id: '0', label: 'All Inputs' }, ...inputs]),
				dropdown('select_edid', 'EDID', edids),
			],
			({ select_input, select_edid }) => `s edid in ${select_input} from ${select_edid}!`,
		),
		power: action(
			'Power',
			[
				dropdown(
					'power_set',
					'Power',
					[
						{ id: '0', label: 'Off' },
						{ id: '1', label: 'On' },
					],
					'1',
				),
			],
			({ power_set }) => `s power ${power_set}!`,
		),
	}
}
