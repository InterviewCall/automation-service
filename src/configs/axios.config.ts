import axios from 'axios';

import { serverConfig } from './server.config';

export const slotBookingService = axios.create({
    baseURL: serverConfig.SLOT_BOOKING_SERVICE_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'x-internal-api-key': serverConfig.SCHEDULER_INTERNAL_API_KEY
    }
});