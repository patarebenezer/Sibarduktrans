import { MigrationInterface, QueryRunner } from "typeorm";

export class Agama1728991241477 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.agama (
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

    // Insert agama data
    await queryRunner.query(`
      INSERT INTO master_data.agama (nama, created_by , updated_by) VALUES
      ('Islam', 1 , 1),
      ('Protestan', 1 , 1),
      ('Katolik', 1 , 1),
      ('Hindu', 1 , 1),
      ('Buddha', 1 , 1),
      ('Khonghucu', 1 , 1)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE master_data.agama
          `);
  }
}
