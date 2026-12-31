import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { Matrix } from './matrix.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class RdlMatrixInstance extends InstanceBase {
	/** @type {Matrix | undefined} */
	device

	async init(config) {
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.setActionDefinitions(getActions(this, Number(config.model) || 16))
		this.device = new Matrix(
			{ host: config.host, port: config.port || DEFAULT_PORT },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
