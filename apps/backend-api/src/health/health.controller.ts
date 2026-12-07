import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/decorators';
import { OracleService } from '../database/oracle.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly oracle: OracleService,
    private readonly config: ConfigService,
  ) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Check NestJS API, Oracle DB, and analytics status' })
  async check(): Promise<Record<string, unknown>> {
    let oracleStatus = 'DOWN';
    try {
      const rows = await this.oracle.query<{ OK: number }>('SELECT 1 AS ok FROM DUAL');
      if (rows[0]?.OK === 1) {
        oracleStatus = 'UP';
      }
    } catch {
      oracleStatus = 'DOWN';
    }

    return {
      status: oracleStatus === 'UP' ? 'UP' : 'DEGRADED',
      service: 'smartmart-backend-api',
      oracle: oracleStatus,
      snowflake: this.config.get<string>('SNOWFLAKE_ENABLED', 'false') === 'true' ? 'ENABLED' : 'DISABLED',
      timestamp: new Date().toISOString(),
    };
  }
}
