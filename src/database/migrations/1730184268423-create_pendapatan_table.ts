import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePendapatanTable1730184268423 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.pendapatan (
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

    // Insert pendapatan data
    await queryRunner.query(`
            INSERT INTO master_data.pendapatan (nama, created_by , updated_by) VALUES
            ('Di bawah 1 jt', 1, 1),
            ('1 jt - 2 jt', 1, 1),
            ('2 jt - 3 jt', 1, 1),
            ('Di atas 3 juta', 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE master_data.pendapatan
        `);
  }
}
