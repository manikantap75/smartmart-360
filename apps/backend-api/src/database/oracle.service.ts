import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import oracledb from 'oracledb';

@Injectable()
export class OracleService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OracleService.name);
  private pool: oracledb.Pool | null = null;

  constructor(private readonly config: ConfigService) {
    oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
    oracledb.fetchAsString = [oracledb.CLOB];
  }

  async onModuleInit(): Promise<void> {
    if (this.config.get<string>('NODE_ENV') === 'test') {
      return;
    }
    this.pool = await oracledb.createPool({
      user: this.config.getOrThrow<string>('ORACLE_USER'),
      password: this.config.getOrThrow<string>('ORACLE_PASSWORD'),
      connectString: this.config.getOrThrow<string>('ORACLE_CONNECT_STRING'),
      poolMin: this.config.get<number>('ORACLE_POOL_MIN', 2),
      poolMax: this.config.get<number>('ORACLE_POOL_MAX', 15),
      poolIncrement: 1,
    });
    this.logger.log('Oracle Thin-mode connection pool initialized');
  }

  async onModuleDestroy(): Promise<void> {
    if (this.pool) {
      await this.pool.close(5);
      this.pool = null;
      this.logger.log('Oracle connection pool closed');
    }
  }

  async getConnection(): Promise<oracledb.Connection> {
    if (!this.pool) {
      throw new Error('Oracle connection pool is not initialized');
    }
    return this.pool.getConnection();
  }

  async query<T = Record<string, unknown>>(
    sql: string,
    binds: oracledb.BindParameters = {},
  ): Promise<T[]> {
    const conn = await this.getConnection();
    try {
      const result = await conn.execute<T>(sql, binds);
      return result.rows ?? [];
    } finally {
      await conn.close();
    }
  }

  async execute(
    sql: string,
    binds: oracledb.BindParameters = {},
    autoCommit = true,
  ): Promise<oracledb.Result<unknown>> {
    const conn = await this.getConnection();
    try {
      return await conn.execute(sql, binds, { autoCommit });
    } finally {
      await conn.close();
    }
  }

  async withTransaction<T>(work: (conn: oracledb.Connection) => Promise<T>): Promise<T> {
    const conn = await this.getConnection();
    try {
      const result = await work(conn);
      await conn.commit();
      return result;
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      await conn.close();
    }
  }
}
