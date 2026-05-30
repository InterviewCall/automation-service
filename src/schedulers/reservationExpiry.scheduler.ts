import cron from 'node-cron';

import logger from '../configs/logger.config';
import { releaseExpiredSlotReservations } from '../services/reservationExpiry.service';

export function startReleaseExpiredSlotReservationsScheduler(): void {
    cron.schedule('*/30 * * * * *', async () => {
        try {
            await releaseExpiredSlotReservations();
        } catch (error) {
            logger.error('Release expired slot reservations scheduler execution failed', { error });
        }
    }, {
        noOverlap: true,
        name: 'release-expired-slot-reservations'
    });
}