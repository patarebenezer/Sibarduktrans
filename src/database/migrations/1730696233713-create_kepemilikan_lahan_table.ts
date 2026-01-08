import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateKepemilikanLahanTable1730696233713
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.kepemilikan_lahan (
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

    // Insert kepemilikan lahan data
    await queryRunner.query(`
      INSERT INTO master_data.kepemilikan_lahan (nama, created_by , updated_by) VALUES
      ('< 0.5Ha', 1, 1),
      ('0.5 - 1Ha', 1, 1),
      ('1 - 2Ha', 1, 1),
      ('> 2Ha', 1, 1)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.kepemilikan_lahan
    `);
  }
}
