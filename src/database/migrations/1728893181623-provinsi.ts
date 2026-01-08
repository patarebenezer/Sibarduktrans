import { MigrationInterface, QueryRunner } from "typeorm";

export class Provinsi1728893181623 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
          CREATE TABLE IF NOT EXISTS master_data.provinsi (
            id SERIAL PRIMARY KEY,
            provinsi VARCHAR(255) NOT NULL,
            is_provinsi_asal BOOLEAN DEFAULT false,
            is_provinsi_tujuan BOOLEAN DEFAULT false,
            ikon_path VARCHAR(255),
            foto_path VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            created_by INTEGER,
            updated_by INTEGER
          )
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
          DROP TABLE IF EXISTS master_data.provinsi
        `);
  }
}
