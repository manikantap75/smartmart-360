declare module 'oracledb' {
  export type BindParameters =
    | Record<string, unknown>
    | Array<unknown>;

  export interface PoolAttributes {
    user?: string;
    password?: string;
    connectString?: string;
    poolMin?: number;
    poolMax?: number;
    poolIncrement?: number;
  }

  export interface ExecuteOptions {
    autoCommit?: boolean;
    outFormat?: number;
  }

  export interface Result<T = unknown> {
    rows?: T[];
    rowsAffected?: number;
    lastRowid?: string;
    outBinds?: unknown;
  }

  export interface Connection {
    execute<T = Record<string, unknown>>(
      sql: string,
      bindParams?: BindParameters,
      options?: ExecuteOptions,
    ): Promise<Result<T>>;
    commit(): Promise<void>;
    rollback(): Promise<void>;
    close(): Promise<void>;
  }

  export interface Pool {
    getConnection(): Promise<Connection>;
    close(drainTimeSeconds?: number): Promise<void>;
  }

  export const OUT_FORMAT_OBJECT: number;
  export const CLOB: number;
  export let outFormat: number;
  export let fetchAsString: number[];

  export function createPool(poolAttributes: PoolAttributes): Promise<Pool>;

  const oracledb: {
    OUT_FORMAT_OBJECT: number;
    CLOB: number;
    outFormat: number;
    fetchAsString: number[];
    createPool(poolAttributes: PoolAttributes): Promise<Pool>;
  };

  export default oracledb;
}
