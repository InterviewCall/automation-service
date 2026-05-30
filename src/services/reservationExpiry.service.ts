import { isAxiosError } from 'axios';

import { releaseExpiredSlotReservationsApi } from '../apis/slotBookingService.api';
import logger from '../configs/logger.config';
import { ApiErrorResponse, ReleaseSlotsResponse, UpdateCountdata } from '../types/Response.type';
import { InternalServerError } from '../utils/errors/app.error';

export async function releaseExpiredSlotReservations(): Promise<void> {
    try {
        const response: ReleaseSlotsResponse = await releaseExpiredSlotReservationsApi();
        const responseData: UpdateCountdata = response.data;

        if(responseData.totalReleasedCount > 0) {
            logger.info('Expired slot reservations released successfully', { responseData });
        }
    } catch (error) {
        if(isAxiosError<ApiErrorResponse>(error)) {
            logger.error('Release expired slot reservations API failed', {
                error: {
                    message: error.message,
                    code: error.code,
                    statusCode: error.response?.status,
                    responseData: error.response?.data,
                    method: error.config?.method?.toUpperCase(),
                    url: error.config?.url
                }
            });

            throw error;
        }

        logger.error('Release expired slot reservations job failed unexpectedly', { error });

        throw new InternalServerError('Something went wrong while releasing expired slot reservations');
    }
}