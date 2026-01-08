import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateIdToBigIntKelurahanTable1730087298489
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE master_data.kelurahan
            ALTER COLUMN id SET DATA TYPE BIGINT;
          `);

    await queryRunner.query(`
            ALTER TABLE master_data.kelurahan
            ALTER COLUMN kecamatan_id SET DATA TYPE BIGINT;
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        ALTER TABLE master_data.kelurahan
        ALTER COLUMN id SET DATA TYPE INTEGER;
      `);

    await queryRunner.query(`
        ALTER TABLE master_data.kelurahan
        ALTER COLUMN kecamatan_id SET DATA TYPE INTEGER;
      `);
  }
}
