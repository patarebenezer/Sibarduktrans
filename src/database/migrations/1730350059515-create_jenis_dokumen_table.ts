import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJenisDokumenTable1730350059515
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.jenis_dokumen (
              id SERIAL PRIMARY KEY,
              jenis VARCHAR(255) NOT NULL,
              is_active BOOLEAN DEFAULT FALSE,
              created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              created_by INT NOT NULL,
              updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              updated_by INT NOT NULL,
              CONSTRAINT fk_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
              CONSTRAINT fk_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
            )
          `);

    // Insert jenis dokumen data
    await queryRunner.query(`
            INSERT INTO master_data.jenis_dokumen (jenis, is_active, created_by , updated_by) VALUES
            ('KTP', true , 1, 1),
            ('Kartu Keluarga (KK)', true , 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.jenis_dokumen
    `);
  }
}
