import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { Result } from '../../common/result/result';

@Injectable()
export class ResultInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((data) => {
        if (data instanceof Result) {
          if (data.isError()) {
            const err = data.getError();
            response.status(400);
            return {
              statusCode: 400,
              error: err.errorCode,
              message: err.message,
            };
          }
          return { data: data.getValue() };
        }
        return data;
      }),
    );
  }
}
