import { MigrationInterface, QueryRunner } from "typeorm";

export class SchemaMasterData1728893181621 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE SCHEMA IF NOT EXISTS master_data
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP SCHEMA IF EXISTS master_data CASCADE
        `);
  }
}
