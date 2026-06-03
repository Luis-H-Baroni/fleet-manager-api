import {
  Injectable,
  Inject,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { Request } from 'express';
import { PinoLogger } from 'nestjs-pino';
import {
  AuditServiceInterface,
  AuditEntry,
} from '../../application/interfaces/audit-service.interface';

const ACTION_MAP: Record<string, AuditEntry['action']> = {
  POST: 'CREATE',
  GET: 'READ',
  PATCH: 'UPDATE',
  PUT: 'UPDATE',
  DELETE: 'DELETE',
};

const ENTITY_ROUTES: Record<string, string> = {
  vehicles: 'vehicle',
  brands: 'brand',
  models: 'model',
};

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(
    @Inject('AuditServiceInterface')
    private readonly audit: AuditServiceInterface,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(AuditInterceptor.name);
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const method = request.method.toUpperCase();
    const action = ACTION_MAP[method];

    if (!action) return next.handle();

    const segments = request.path.split('/').filter(Boolean);
    const resource = segments.find((s) => ENTITY_ROUTES[s]);
    if (!resource) return next.handle();

    const entity = ENTITY_ROUTES[resource];
    const entityId = request.params['id'] || null;
    const user = (request as any).user;

    return next.handle().pipe(
      tap((response) => {
        const entry: AuditEntry = {
          action,
          entity,
          entityId: entityId || response?.data?.id || null,
          performedBy: user?.id || 'anonymous',
          timestamp: new Date(),
          payloadAfter: response?.data ?? response,
          ipAddress: request.ip,
          requestId: request.headers['x-request-id'] as string | undefined,
        };

        this.audit.log(entry).catch((err) => {
          this.logger.warn('Failed to write audit log', err);
        });
      }),
    );
  }
}
