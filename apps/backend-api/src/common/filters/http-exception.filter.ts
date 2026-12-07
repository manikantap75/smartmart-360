import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiErrorResponse } from '@smartmart/shared-types';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let error = 'Internal Server Error';
    let message = 'An unexpected server error occurred';
    let details: Record<string, string[]> | undefined;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const body = exception.getResponse();
      if (typeof body === 'string') {
        message = body;
      } else if (typeof body === 'object' && body !== null) {
        const record = body as Record<string, unknown>;
        error = String(record.error ?? exception.name);
        message = Array.isArray(record.message)
          ? record.message.join('; ')
          : String(record.message ?? exception.message);
        if (record.details && typeof record.details === 'object') {
          details = record.details as Record<string, string[]>;
        }
      }
    } else if (exception instanceof Error) {
      this.logger.error({ err: exception, path: req.url }, 'Unhandled backend exception');
    }

    const payload: ApiErrorResponse = {
      statusCode,
      error,
      message,
      path: req.url,
      timestamp: new Date().toISOString(),
      ...(details ? { details } : {}),
    };

    res.status(statusCode).json(payload);
  }
}
