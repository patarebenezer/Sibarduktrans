import { MigrationInterface, QueryRunner } from "typeorm";

export class Kabupaten1728893181624 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS master_data.kabupaten (
        id SERIAL PRIMARY KEY,
        provinsi_id INTEGER NOT NULL,
        kabupaten VARCHAR(255) NOT NULL,
        is_kabupaten_tujuan BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_by INTEGER,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_by INTEGER,
        CONSTRAINT fk_provinsi FOREIGN KEY (provinsi_id) 
                    REFERENCES master_data.provinsi(id) 
                    ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE master_data.kabupaten
    `);
  }
}
