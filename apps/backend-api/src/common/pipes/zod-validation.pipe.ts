import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}

  transform(value: unknown): unknown {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      const details: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const key = issue.path.join('.') || 'body';
        details[key] = details[key] ?? [];
        details[key].push(issue.message);
      }
      throw new BadRequestException({
        error: 'Validation Error',
        message: result.error.issues[0]?.message ?? 'Invalid input payload',
        details,
      });
    }
    return result.data;
  }
}
