import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJenisTransmigrasiTable1730176453463
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.jenis_transmigrasi (
              id SERIAL PRIMARY KEY,
              nama VARCHAR(255) NOT NULL,
              created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              created_by INT NOT NULL,
              updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              updated_by INT NOT NULL,
              CONSTRAINT fk_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
              CONSTRAINT fk_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
            )
          `);

    // Insert jenis transmigrasi data
    await queryRunner.query(`
            INSERT INTO master_data.jenis_transmigrasi (nama, created_by , updated_by) VALUES
            ('Transmigrasi Umum (TU)', 1, 1),
            ('Transmigrasi Swakarsa Mandiri (TSM)', 1, 1),
            ('Transmigrasi Swakarsa Berbantuan (TSB)', 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.jenis_transmigrasi
    `);
  }
}
