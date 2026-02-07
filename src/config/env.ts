import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  db: {
    host: string;
    port: number;
    name: string;
    user: string;
    password: string;
    dialect: 'mysql' | 'postgres';
  };
}

function getEnvConfig(): EnvConfig {
  const port = parseInt(process.env.PORT || '3000', 10);
  const dbPort = parseInt(process.env.DB_PORT || '3306', 10);

  return {
    port,
    nodeEnv: process.env.NODE_ENV || 'development',
    db: {
      host: process.env.DB_HOST || 'localhost',
      port: dbPort,
      name: process.env.DB_NAME || 'meeting_booking_db',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      dialect: (process.env.DB_DIALECT || 'mysql') as 'mysql' | 'postgres',
    },
  };
}

export const env = getEnvConfig();

