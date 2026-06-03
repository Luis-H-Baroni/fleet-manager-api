import { ResultInterceptor } from '@src/shared/presentation/interceptors/result.interceptor';
import { Result } from '@src/shared/result/result';
import { DomainError } from '@src/shared/errors/domain-error';
import { ModelNotFoundError } from '@src/modules/models/domain/errors/model-not-found.error';
import { DuplicateModelNameError } from '@src/modules/models/domain/errors/duplicate-model-name.error';
import { ModelHasVehiclesError } from '@src/modules/models/domain/errors/model-has-vehicles.error';
import { VehicleNotFoundError } from '@src/modules/vehicles/domain/errors/vehicle-not-found.error';
import { DuplicateLicensePlateError } from '@src/modules/vehicles/domain/errors/duplicate-license-plate.error';
import { DuplicateChassisError } from '@src/modules/vehicles/domain/errors/duplicate-chassis.error';
import { DuplicateRenavamError } from '@src/modules/vehicles/domain/errors/duplicate-renavam.error';
import { InvalidLicensePlateError } from '@src/modules/vehicles/domain/errors/invalid-license-plate.error';
import { BrandNotFoundError } from '@src/modules/brands/domain/errors/brand-not-found.error';
import { BrandHasModelsError } from '@src/modules/brands/domain/errors/brand-has-models.error';
import { DuplicateBrandNameError } from '@src/modules/brands/domain/errors/duplicate-brand-name.error';
import { InvalidRenavamError } from '@src/modules/vehicles/domain/errors/invalid-renavam.error';
import { InvalidVehicleYearError } from '@src/modules/vehicles/domain/errors/invalid-vehicle-year.error';
import { InvalidCredentialsError } from '@src/modules/auth/domain/errors/invalid-credentials.error';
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

  it('should map ModelNotFoundError to 400 NOT_FOUND', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new ModelNotFoundError('uuid-x'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(result.error).toBe('NOT_FOUND');
      done();
    });
  });

  it('should map DuplicateModelNameError to 400 DUPLICATE_MODEL_NAME', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new DuplicateModelNameError('Civic'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('DUPLICATE_MODEL_NAME');
      done();
    });
  });

  it('should map DuplicateLicensePlateError to 400 DUPLICATE_LICENSE_PLATE', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new DuplicateLicensePlateError('ABC1D23'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('DUPLICATE_LICENSE_PLATE');
      done();
    });
  });

  it('should map DuplicateChassisError to 400 DUPLICATE_CHASSIS', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new DuplicateChassisError('chassis-1'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('DUPLICATE_CHASSIS');
      done();
    });
  });

  it('should map DuplicateRenavamError to 400 DUPLICATE_RENAVAM', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new DuplicateRenavamError('12345678901'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('DUPLICATE_RENAVAM');
      done();
    });
  });

  it('should map ModelHasVehiclesError to 400 CONFLICT', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new ModelHasVehiclesError())),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('CONFLICT');
      done();
    });
  });

  it('should map InvalidLicensePlateError to 400 VALIDATION_ERROR', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new InvalidLicensePlateError('INVALID'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('VALIDATION_ERROR');
      done();
    });
  });

  it('should map VehicleNotFoundError to 400 NOT_FOUND', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new VehicleNotFoundError('uuid-x'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(result.error).toBe('NOT_FOUND');
      done();
    });
  });

  it('should map BrandNotFoundError to 400 NOT_FOUND', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new BrandNotFoundError('brand-1'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('NOT_FOUND');
      done();
    });
  });

  it('should map BrandHasModelsError to 400 CONFLICT', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new BrandHasModelsError())),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('CONFLICT');
      done();
    });
  });

  it('should map DuplicateBrandNameError to 400 DUPLICATE_BRAND_NAME', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new DuplicateBrandNameError('Honda'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('DUPLICATE_BRAND_NAME');
      done();
    });
  });

  it('should map InvalidRenavamError to 400 VALIDATION_ERROR', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new InvalidRenavamError('INVALID'))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('VALIDATION_ERROR');
      done();
    });
  });

  it('should map InvalidVehicleYearError to 400 VALIDATION_ERROR', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new InvalidVehicleYearError(1800))),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('VALIDATION_ERROR');
      done();
    });
  });

  it('should map InvalidCredentialsError to 400 UNAUTHORIZED', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.fail(new InvalidCredentialsError())),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result.error).toBe('UNAUTHORIZED');
      done();
    });
  });

  it('should wrap Result.ok null in { data: null }', (done) => {
    const context = createContext() as any;
    const next = {
      handle: () => of(Result.ok(null)),
    };

    interceptor.intercept(context, next).subscribe((result) => {
      expect(result).toEqual({ data: null });
      done();
    });
  });
});
