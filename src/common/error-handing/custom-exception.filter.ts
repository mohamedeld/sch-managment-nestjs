import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Response } from 'express';
import { BaseCustomException } from './custom-exceptions/base-custom-exception';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response: Response = host.switchToHttp().getResponse();
    if (exception instanceof BaseCustomException) {
      return response.status(exception.status).send({
        errors: exception.formatError(),
      });
    }

    console.log(exception);
    return response.status(500).json({
      errors: [{ message: `Internal Server Error` }],
    });
  }
}
