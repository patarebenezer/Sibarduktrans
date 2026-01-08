import { MigrationInterface, QueryRunner } from "typeorm";

export class Kecamatan1729835865450 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
          CREATE TABLE IF NOT EXISTS master_data.kecamatan (
            id INTEGER PRIMARY KEY,
            kabupaten_id INTEGER NOT NULL,
            kecamatan VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            created_by INTEGER,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_by INTEGER,
            CONSTRAINT fk_kabupaten FOREIGN KEY (kabupaten_id) 
                        REFERENCES master_data.kabupaten(id) 
                        ON DELETE CASCADE
          )
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
          DROP TABLE master_data.kecamatan
        `);
  }
}
