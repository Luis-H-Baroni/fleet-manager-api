import { Params, nativeLoggerOptions } from 'nestjs-pino';
import { IncomingMessage, ServerResponse } from 'http';
import { ConfigService } from '@nestjs/config';

export function getLoggerConfig(configService: ConfigService): Params {
  const isDev = configService.get<string>('NODE_ENV') === 'development';
  return {
    pinoHttp: {
      ...nativeLoggerOptions,
      transport: isDev
        ? {
            target: 'pino-pretty',
            options: { colorize: true, singleLine: false },
          }
        : undefined,
      redact: {
        paths: [
          'req.headers.authorization',
          'req.headers.cookie',
          'req.headers["x-api-key"]',
          'req.body.password',
          'req.body.token',
          'res.headers["set-cookie"]',
        ],
        censor: '[REDACTED]',
      },
      serializers: {
        ...nativeLoggerOptions.serializers,
        req(req: IncomingMessage) {
          return {
            id: (req as any).id,
            method: req.method,
            url: req.url,
          };
        },
        res(res: ServerResponse) {
          return {
            statusCode: res.statusCode,
          };
        },
      },

      genReqId(req) {
        return (
          (req.headers['x-request-id'] as string) ??
          (req.headers['x-correlation-id'] as string) ??
          crypto.randomUUID()
        );
      },

      customSuccessMessage(req: any, res: any, responseTime: number) {
        return `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`;
      },
      customErrorMessage(req: any, _res: any, error: Error) {
        return `${req.method} ${req.url} - ${error.message}`;
      },

      autoLogging: {
        ignore: (req) =>
          ['/health', '/ready', '/metrics'].includes(req.url ?? ''),
      },
    },
  };
}
