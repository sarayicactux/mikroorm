import { join } from 'path';
import * as dotenv from 'dotenv';
import { defineConfig } from '@mikro-orm/postgresql';
import { SeedManager } from '@mikro-orm/seeder';

dotenv.config();

const {
  SERVICE_DATABASE_HOST,
  SERVICE_DATABASE_PASS,
  SERVICE_DATABASE_USER,
  SERVICE_DATABASE_PORT,
  SERVICE_DATABASE_NAME,
  MIKRO_ORM_DEBUG,
} = process.env;

export default defineConfig({
  entities: [
    join(
      __dirname,
      '..',
      '..',
      'modules',
      '**',
      'infrastructure/entities',
      '*.entity.js',
    ),
  ],
  entitiesTs: [
    join(
      __dirname,
      '..',
      '..',
      'modules',
      '**',
      'infrastructure/entities',
      '*.entity.ts',
    ),
  ],
  host: SERVICE_DATABASE_HOST,
  dbName: SERVICE_DATABASE_NAME,
  user: SERVICE_DATABASE_USER,
  password: SERVICE_DATABASE_PASS,
  port: Number.parseInt(SERVICE_DATABASE_PORT),
  debug: MIKRO_ORM_DEBUG === 'true',
  extensions: [SeedManager],
  seeder: {
    path: './seeders',
    pathTs: './seeders',
  },
  migrations: {
    tableName: 'mikro_orm_migrations',
    path: './migrations',
    glob: '!(*.d).{js,ts}',
    transactional: true,
    disableForeignKeys: true,
    safe: true,
    silent: true,
  },
});
