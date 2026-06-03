import { ExceptionFilter } from '@src/shared/presentation/filters/exception.filter';
import {
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';

describe('ExceptionFilter', () => {
  let filter: ExceptionFilter;
  let mockResponse: any;
  let mockRequest: any;
  let mockHost: any;
  let mockLogger: any;

  beforeEach(() => {
    mockLogger = {
      setContext: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
      info: jest.fn(),
    };
    filter = new ExceptionFilter(mockLogger as any);
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockRequest = {};
    mockHost = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
        getResponse: () => mockResponse,
      }),
    };
  });

  it('should handle BadRequestException with VALIDATION_ERROR', () => {
    const exception = new BadRequestException('name must not be empty');

    filter.catch(exception, mockHost);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 400,
        error: 'VALIDATION_ERROR',
      }),
    );
  });

  it('should handle UnauthorizedException with UNAUTHORIZED', () => {
    const exception = new UnauthorizedException();

    filter.catch(exception, mockHost);

    expect(mockResponse.status).toHaveBeenCalledWith(401);
    expect(mockResponse.json).toHaveBeenCalledWith({
      statusCode: 401,
      error: 'UNAUTHORIZED',
      message: 'Invalid or expired token',
    });
  });

  it('should handle ForbiddenException with FORBIDDEN', () => {
    const exception = new ForbiddenException();

    filter.catch(exception, mockHost);

    expect(mockResponse.status).toHaveBeenCalledWith(403);
    expect(mockResponse.json).toHaveBeenCalledWith({
      statusCode: 403,
      error: 'FORBIDDEN',
      message: 'Insufficient permissions',
    });
  });

  it('should handle unknown exceptions with INTERNAL_ERROR', () => {
    const exception = new Error('something broke');

    filter.catch(exception, mockHost);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      statusCode: 500,
      error: 'INTERNAL_ERROR',
      message: 'Internal server error',
    });
  });

  it('should handle NotFoundException as INTERNAL_ERROR', () => {
    const exception = new NotFoundException();

    filter.catch(exception, mockHost);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      statusCode: 500,
      error: 'INTERNAL_ERROR',
      message: 'Internal server error',
    });
  });

  it('should log method and url for unknown exceptions', () => {
    const exception = new Error('something broke');
    mockRequest = { method: 'POST', url: '/api/v1/vehicles' };

    filter.catch(exception, mockHost);

    expect(mockLogger.error).toHaveBeenCalledWith(
      expect.objectContaining({
        err: exception,
        method: 'POST',
        url: '/api/v1/vehicles',
      }),
      'Unhandled exception',
    );
  });
});
