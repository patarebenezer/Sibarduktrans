import { MigrationInterface, QueryRunner } from "typeorm";

export class Kelurahan1729847387943 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
              CREATE TABLE IF NOT EXISTS master_data.kelurahan (
                id INTEGER PRIMARY KEY,
                kecamatan_id INTEGER NOT NULL,
                kelurahan VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                created_by INTEGER,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_by INTEGER,
                CONSTRAINT fk_kecamatan FOREIGN KEY (kecamatan_id) 
                            REFERENCES master_data.kecamatan(id) 
                            ON DELETE CASCADE
              )
            `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
              DROP TABLE master_data.kelurahan
            `);
  }
}
