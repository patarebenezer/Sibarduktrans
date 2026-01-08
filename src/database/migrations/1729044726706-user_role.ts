import { MigrationInterface, QueryRunner } from "typeorm";

export class UserRole1729044726706 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS user_role (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        role_id INT NOT NULL,
        CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        CONSTRAINT fk_roles FOREIGN KEY (role_id) REFERENCES master_data.roles(id) ON DELETE CASCADE
      )
    `);

    // Insert user role data
    await queryRunner.query(`
      INSERT INTO user_role (user_id, role_id) VALUES
      (1, 1)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE user_role
    `);
  }
}
