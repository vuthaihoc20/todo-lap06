import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'
import { app } from './firebase'

const analytics = app && app.options.measurementId
  ? isSupported().then(ok => ok ? getAnalytics(app) : null).catch(() => null)
  : null

export function track(name, params) {
  analytics?.then(instance => {
    if (instance) logEvent(instance, name, params)
  }).catch(() => console.warn('Không thể ghi sự kiện Analytics.'))
}
