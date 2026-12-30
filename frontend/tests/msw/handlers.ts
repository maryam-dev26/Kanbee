import { http, HttpResponse } from 'msw/http'
import { API_BASE_URL } from '../../src/utils/api'

export const handlers = [
  http.get(`${API_BASE_URL}/api/health`, () => {
    return HttpResponse.json({
      success: true,
      message: 'Kanbee API is healthy',
      data: { status: 'ok' },
    })
  }),
]