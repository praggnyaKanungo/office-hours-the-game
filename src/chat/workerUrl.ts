// Where the Worker lives online. `npm run deploy:worker` prints this address.
const ONLINE_URL = 'https://office-hours.praggnya.workers.dev'

// On your computer, vite.config.ts passes the calls on, so no address is needed.
export const WORKER_URL = import.meta.env.PROD ? ONLINE_URL : ''
