import {
  ExceptionFilter as NestExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

@Catch()
export class ExceptionFilter implements NestExceptionFilter {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(ExceptionFilter.name);
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    if (exception instanceof BadRequestException) {
      const resp = exception.getResponse();
      return response.status(400).json({
        statusCode: 400,
        error: 'VALIDATION_ERROR',
        message: typeof resp === 'string' ? resp : (resp as any).message,
      });
    }

    if (exception instanceof UnauthorizedException) {
      return response.status(401).json({
        statusCode: 401,
        error: 'UNAUTHORIZED',
        message: 'Invalid or expired token',
      });
    }

    if (exception instanceof ForbiddenException) {
      return response.status(403).json({
        statusCode: 403,
        error: 'FORBIDDEN',
        message: 'Insufficient permissions',
      });
    }

    this.logger.error(
      {
        err: exception,
        method: request.method,
        url: request.url,
      },
      'Unhandled exception',
    );

    return response.status(500).json({
      statusCode: 500,
      error: 'INTERNAL_ERROR',
      message: 'Internal server error',
    });
  }
}
