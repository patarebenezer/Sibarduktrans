import { MigrationInterface, QueryRunner } from "typeorm";

export class Roles1729044533695 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS master_data.roles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL
      )
    `);

    // Insert role data
    await queryRunner.query(`
      INSERT INTO master_data.roles (name) VALUES
      ('superadmin'),
      ('administrator'),
      ('administrator_wilayah'),
      ('transmigran')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE master_data.roles
    `);
  }
}
