import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateStatusKeluargaTable1730106887313
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.status_keluarga (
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

    // Insert status keluarga data
    await queryRunner.query(`
            INSERT INTO master_data.status_keluarga (nama, created_by , updated_by) VALUES
            ('ISTRI', 1, 1),
            ('ANAK', 1, 1),
            ('ANAK ANGKAT', 1, 1),
            ('AYAH', 1, 1),
            ('IBU', 1, 1),
            ('KAKAK', 1, 1),
            ('ADIK', 1, 1),
            ('CUCU', 1, 1),
            ('KEPONAKAN', 1, 1),
            ('MERTUA', 1, 1),
            ('MENANTU', 1, 1),
            ('SUAMI', 1, 1),
            ('FAMILI LAIN', 1, 1),
            ('PAMAN', 1, 1),
            ('BIBI', 1, 1),
            ('KAKEK', 1, 1),
            ('NENEK', 1, 1),
            ('SAUDARA', 1, 1),
            ('SAUDARI', 1, 1),
            ('TANGGUNGAN', 1, 1),
            ('TETANGGA', 1, 1),
            ('ADIK IPAR', 1, 1),
            ('KAKAK IPAR', 1, 1),
            ('IBU TIRI', 1, 1),
            ('SEPUPU', 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.status_keluarga
      `);
  }
}
