import { ConfigService } from '@nestjs/config';
import { HealthController } from '../src/health/health.controller';
import { OracleService } from '../src/database/oracle.service';

describe('HealthController', () => {
  it('reports UP when Oracle query returns 1', async () => {
    const oracle = {
      query: jest.fn().mockResolvedValue([{ OK: 1 }]),
    } as unknown as OracleService;
    const config = {
      get: jest.fn().mockReturnValue('false'),
    } as unknown as ConfigService;

    const controller = new HealthController(oracle, config);
    const res = await controller.check();

    expect(res.status).toBe('UP');
    expect(res.oracle).toBe('UP');
    expect(res.snowflake).toBe('DISABLED');
  });

  it('reports DEGRADED when Oracle query fails', async () => {
    const oracle = {
      query: jest.fn().mockRejectedValue(new Error('TNS timeout')),
    } as unknown as OracleService;
    const config = {
      get: jest.fn().mockReturnValue('false'),
    } as unknown as ConfigService;

    const controller = new HealthController(oracle, config);
    const res = await controller.check();

    expect(res.status).toBe('DEGRADED');
    expect(res.oracle).toBe('DOWN');
  });
});
