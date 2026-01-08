import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeSerialToIntKabupatenId1729572521832
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
                ALTER TABLE master_data.kabupaten ALTER COLUMN id DROP DEFAULT;
                ALTER TABLE master_data.kabupaten ALTER COLUMN id SET DATA TYPE INTEGER;
              `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
                ALTER TABLE master_data.kabupaten ALTER COLUMN id SET DATA TYPE SERIAL;
              `);
  }
}
