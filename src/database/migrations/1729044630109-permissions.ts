import { MigrationInterface, QueryRunner } from "typeorm";

export class Permissions1729044630109 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS master_data.permissions (
        id SERIAL PRIMARY KEY,
        code VARCHAR(255) NOT NULL UNIQUE,
        name VARCHAR(255) NOT NULL
      )
    `);

    // Insert permission data
    await queryRunner.query(`
      INSERT INTO master_data.permissions (code, name) VALUES
      ('can_create_master_data_agama', 'create agama'),
      ('can_update_master_data_agama', 'update agama'),
      ('can_delete_master_data_agama', 'delete agama'),
      ('can_read_master_data_agama', 'read agama'),
      ('can_list_master_data_agama', 'list agama')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE master_data.permissions
    `);
  }
}
