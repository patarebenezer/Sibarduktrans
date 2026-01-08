import { MigrationInterface, QueryRunner } from "typeorm";

export class UserPermission1729044756162 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS user_permission (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        permission_id INT NOT NULL,
        CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        CONSTRAINT fk_permission FOREIGN KEY (permission_id) REFERENCES master_data.permissions(id) ON DELETE CASCADE
      )
    `);

    // Insert user permission data
    await queryRunner.query(`
      INSERT INTO user_permission (user_id, permission_id) VALUES
      (1, 1),
      (1, 2),
      (1, 3),
      (1, 4),
      (1, 5)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE user_permission
    `);
  }
}
