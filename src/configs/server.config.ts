import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number
    NODE_ENV: string
    SCHEDULER_INTERNAL_API_KEY: string
    SLOT_BOOKING_SERVICE_BASE_URL: string
}

dotenv.config();

export const serverConfig: ServerConfig =  {
    PORT: Number(process.env.PORT) || 3004,
    NODE_ENV: process.env.NODE_ENV || 'development',
    SCHEDULER_INTERNAL_API_KEY: process.env.SCHEDULER_INTERNAL_API_KEY || '',
    SLOT_BOOKING_SERVICE_BASE_URL: process.env.SLOT_BOOKING_SERVICE_BASE_URL || 'https://localhost:3004/api/v1'
};