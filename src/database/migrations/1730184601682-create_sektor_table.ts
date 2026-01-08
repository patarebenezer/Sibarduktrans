import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSektorTable1730184601682 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.sektor (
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

    // Insert sektor data
    await queryRunner.query(`
            INSERT INTO master_data.sektor (nama, created_by , updated_by) VALUES
            ('Pertanian', 1, 1),
            ('Perkebunan', 1, 1),
            ('Kehutanan', 1, 1),
            ('Perikanan', 1, 1),
            ('Peternakan', 1, 1),
            ('Dagang', 1, 1),
            ('Tukang', 1, 1),
            ('Lainnya', 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE master_data.sektor
        `);
  }
}
