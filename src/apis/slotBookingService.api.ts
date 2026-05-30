import { slotBookingService } from '../configs/axios.config';
import { ReleaseSlotsResponse } from '../types/Response.type';

export async function releaseExpiredSlotReservationsApi(): Promise<ReleaseSlotsResponse> {
    const response = await slotBookingService.put<ReleaseSlotsResponse>(
        '/internal-job/release-expired-slot-reservations'
    );

    return response.data;
}