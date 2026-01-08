import { MigrationInterface, QueryRunner } from "typeorm";

export class RolePermission1729044840543 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS role_permission (
        id SERIAL PRIMARY KEY,
        role_id INT NOT NULL,
        permission_id INT NOT NULL,
        CONSTRAINT fk_roles FOREIGN KEY (role_id) REFERENCES master_data.roles(id) ON DELETE CASCADE,
        CONSTRAINT fk_permission FOREIGN KEY (permission_id) REFERENCES master_data.permissions(id) ON DELETE CASCADE
      )
    `);

    // Insert role permission data
    await queryRunner.query(`
      INSERT INTO role_permission (role_id, permission_id) VALUES
      (1, 1),
      (1, 2),
      (1, 3),
      (1, 4),
      (1, 5)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE role_permission
    `);
  }
}
