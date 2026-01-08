import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePolaUsahaTable1730174616558 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.pola_usaha (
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

    // Insert pola usaha data
    await queryRunner.query(`
            INSERT INTO master_data.pola_usaha (id, nama, created_by , updated_by) VALUES
            (1, 'TU-TPLK', 1, 1),
            (2, 'TU-TPLB', 1, 1),
            (5, 'TU-NELAYAN', 1, 1),
            (8, 'TU-TERNAK', 1, 1),
            (10, 'PENATAAN', 1, 1),
            (11, 'TU-BUN', 1, 1),
            (12, 'TU-TANI', 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.pola_usaha
    `);
  }
}
