import fs from 'fs';
import path from 'path';
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

import { getCorrelationId } from '../utils/helpers/request.helper';
import { serverConfig } from './server.config';

const logDir = path.join(process.cwd(), 'logs');

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logFormat = winston.format.printf((info) => {
    const {
        level,
        message,
        timestamp,
        stack,
        service,
        ...meta
    } = info;

    const output = {
        level,
        message,
        timestamp,
        service,
        correlationId: getCorrelationId() || null,
        stack,
        data: meta
    };

    return JSON.stringify(output);
});

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',

    defaultMeta: {
        service: process.env.SERVICE_NAME || 'scheduler-service'
    },

    format: winston.format.combine(
        winston.format.timestamp({
            format: 'DD-MM-YYYY HH:mm:ss'
        }),
        winston.format.errors({ stack: true }),
        logFormat
    ),

    transports: [
        new DailyRotateFile({
            dirname: logDir,
            filename: '%DATE%-combined.log',
            datePattern: 'DD-MM-YYYY',
            maxSize: '20m',
            maxFiles: '14d',
            zippedArchive: true,
            auditFile: path.join(logDir, '.combined-audit.json')
        }),

        new DailyRotateFile({
            dirname: logDir,
            filename: '%DATE%-error.log',
            datePattern: 'DD-MM-YYYY',
            level: 'error',
            maxSize: '20m',
            maxFiles: '30d',
            zippedArchive: true,
            auditFile: path.join(logDir, '.error-audit.json')
        })
    ],

    exceptionHandlers: [
        new DailyRotateFile({
            dirname: logDir,
            filename: '%DATE%-exceptions.log',
            datePattern: 'DD-MM-YYYY',
            maxSize: '20m',
            maxFiles: '30d',
            zippedArchive: true,
            auditFile: path.join(logDir, '.exceptions-audit.json')
        })
    ],

    rejectionHandlers: [
        new DailyRotateFile({
            dirname: logDir,
            filename: '%DATE%-rejections.log',
            datePattern: 'DD-MM-YYYY',
            maxSize: '20m',
            maxFiles: '30d',
            zippedArchive: true,
            auditFile: path.join(logDir, '.rejections-audit.json')
        })
    ]
});

if (serverConfig.NODE_ENV !== 'production') {
    logger.add(
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        })
    );
}

export default logger;