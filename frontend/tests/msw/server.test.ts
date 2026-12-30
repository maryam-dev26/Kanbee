import { afterAll, afterEach, beforeAll, expect, test } from 'vitest'
import { apiRequest } from '../../src/utils/api'
import { resetServer, startServer, stopServer } from './server'

beforeAll(startServer)
afterEach(resetServer)
afterAll(stopServer)

test('returns the mocked health response', async () => {
  await expect(apiRequest('/api/health')).resolves.toMatchObject({
    data: { status: 'ok' },
  })
})