import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)

export function startServer() {
  server.listen({ onUnhandledFrame: 'error' })
}

export function resetServer() {
  server.resetHandlers()
}

export function stopServer() {
  server.close()
}