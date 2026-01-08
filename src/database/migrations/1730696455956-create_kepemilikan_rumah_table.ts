import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateKepemilikanRumahTable1730696455956
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.kepemilikan_rumah (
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

    // Insert kepemilikan rumah data
    await queryRunner.query(`
    INSERT INTO master_data.kepemilikan_lahan (nama, created_by , updated_by) VALUES
    ('Rumah milik', 1, 1),
    ('Menyewa', 1, 1),
    ('Numpang', 1, 1),
    ('Lainnya', 1, 1)
  `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.kepemilikan_rumah
    `);
  }
}
