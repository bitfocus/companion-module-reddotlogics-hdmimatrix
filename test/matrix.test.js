import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { getActions } from '../src/actions.js'
import { Matrix } from '../src/matrix.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('sends every command from one button', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const connected = Promise.withResolvers()
	const device = new Matrix(
		{ host: '127.0.0.1', port: server.address().port },
		{ onStatus: (status) => status === 'ok' && connected.resolve(), onLog: () => {} },
	)
	t.after(() => {
		device.destroy()
		server.close()
	})
	const [socket] = await once(server, 'connection')
	await connected.promise
	let received = ''
	socket.on('data', (data) => (received += data))
	device.send('s in 6 av out 2!')
	device.send('s power 1!')
	const expected = '\r\ns in 6 av out 2!\r\ns power 1!\r\n'
	while (received.length < expected.length) await once(socket, 'data')
	assert.equal(received, expected)
})

test('the choices follow the size of the matrix', () => {
	for (const size of [8, 16]) {
		const { route, set_edid } = getActions({}, size)
		assert.deepEqual(
			route.options.map(({ choices }) => choices.at(-1).id),
			[String(size), String(size)],
		)
		assert.deepEqual(set_edid.options[1].choices.at(-1), {
			id: String(23 + size),
			label: `Copy from HDMI output ${size}`,
		})
	}
})

test('existing connections keep 16 ports, and get a numeric port', () => {
	const config = { host: '10.0.0.1', port: '23' }
	const { updatedConfig } = UpgradeScripts[0]({}, { config, actions: [], feedbacks: [] })
	assert.deepEqual(updatedConfig, { host: '10.0.0.1', port: 23, model: '16' })
})
