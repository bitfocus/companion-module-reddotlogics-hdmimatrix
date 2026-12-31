// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text, and there was no model to choose
	(_context, { config }) => {
		const updatedConfig = config && { ...config }
		if (updatedConfig) {
			updatedConfig.port = Number(config.port) || 23
			updatedConfig.model ??= '16'
		}
		return { updatedConfig: updatedConfig ?? null, updatedActions: [], updatedFeedbacks: [] }
	},
]
