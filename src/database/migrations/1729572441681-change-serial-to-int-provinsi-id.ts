import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeSerialToIntProvinsiId1729572441681
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE master_data.provinsi ALTER COLUMN id DROP DEFAULT;
            ALTER TABLE master_data.provinsi ALTER COLUMN id SET DATA TYPE INTEGER;
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE master_data.provinsi ALTER COLUMN id SET DATA TYPE SERIAL;
          `);
  }
}
