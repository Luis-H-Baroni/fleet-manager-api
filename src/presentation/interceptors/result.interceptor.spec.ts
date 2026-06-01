import { ResultInterceptor } from './result.interceptor';
import { Result } from '../../common/result/result';
import { DomainError } from '../../common/errors/domain-error';
import { of } from 'rxjs';

class TestNotFoundError extends DomainError {
  readonly errorCode = 'NOT_FOUND';
  constructor() {
    super('Resource not found');
  }
}

describe('ResultInterceptor', () => {
  let interceptor: ResultInterceptor<any>;
  let mockResponse: any;
  let mockRequest: any;

  beforeEach(() => {
    interceptor = new ResultInterceptor();
    mockResponse = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    mockRequest = {};
  });

  const createContext = () => ({
    switchToHttp: () => ({
      getRequest: () => mockRequest,
      getResponse: () => mockResponse,
    }),
    getHandler: () => ({}),
    getClass: () => ({}),
  });

  it('should wrap Result.ok value in { data }', (done) => {
    const context = createContext() as any;
    const next = { handle: () => of(Result.ok({ id: '1' })) };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result).toEqual({ data: { id: '1' } });
      done();
    });
  });

  it('should translate Result.fail to error envelope with status 400', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new TestNotFoundError())),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(result).toEqual({
        statusCode: 400,
        error: 'NOT_FOUND',
        message: 'Resource not found',
      });
      done();
    });
  });

  it('should pass through non-Result values unchanged', (done) => {
    const context = createContext() as any;
    const next = { handle: () => of('plain-value') };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result).toBe('plain-value');
      done();
    });
  });
});
