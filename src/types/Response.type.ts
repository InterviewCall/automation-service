import { AppError } from '../utils/errors/app.error';

export type UpdateCountdata = {
    totalReleasedCount: number,
    updatedBookingCount: number,
    updatedDateTimeSlotCount: number
}

export type ReleaseSlotsResponse = {
    success: boolean,
    message: string,
    data: UpdateCountdata,
    error: Record<string, unknown>
}

export type ApiErrorResponse = {
    success: boolean;
    message: string;
    data: unknown;
    error: AppError;
};