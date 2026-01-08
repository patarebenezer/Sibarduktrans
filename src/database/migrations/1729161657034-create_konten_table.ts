import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateKontenTable1729161657034 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS konten (
                id SERIAL PRIMARY KEY,
                judul VARCHAR(255) NOT NULL,
                deskripsi text NOT NULL,
                alamat_url VARCHAR(255) NOT NULL,
                foto_path VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                created_by INT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_by INT,
                CONSTRAINT fk_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
                CONSTRAINT fk_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
            )
        `);
    }
    

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE konten
          `);
    }

}
