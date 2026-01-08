export const IS_PRODUCTION = process.env.NODE_ENV === "production";
export const IS_DEBUG = process.env.NODE_ENV !== "production";

export const POSTGRES_DB = process.env.POSTGRES_DB ?? "postgres";
export const POSTGRES_USER = process.env.POSTGRES_USER ?? "postgres";
export const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD ?? "postgres";
export const POSTGRES_HOST = process.env.POSTGRES_HOST ?? "localhost";
export const POSTGRES_PORT = process.env.POSTGRES_PORT ?? "5432";

export const DB2REST_HOST = process.env.DB2REST_HOST ?? "localhost";
export const DB2REST_PORT = process.env.DB2REST_PORT ?? "8080";

export const API_URL = `http://${DB2REST_HOST}:${DB2REST_PORT}/v1/rdbms/db/`;
