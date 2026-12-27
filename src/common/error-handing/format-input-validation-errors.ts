import { ArgumentsHost, ValidationError } from '@nestjs/common';
import { IErrorResponse } from './error-response.interface';

function parseArgs(json: string): Record<string, unknown> {
  const parsed: unknown = JSON.parse(json);

  if (typeof parsed === 'object' && parsed !== null) {
    return parsed as Record<string, unknown>;
  }

  return {};
}

export function formatInputValidationErrors(
  errors: ValidationError[],
  host: ArgumentsHost,
): IErrorResponse[] {
  return errors.flatMap((error) => {
    const constraints = error.constraints ?? {};

    return Object.values(constraints).map((message) => {
      const [translationKey, argsJson] = message.split('|');

      let translatedMessage = message;
      return {
        field: error.property,
        message: translatedMessage,
      };
    });
  });
}
