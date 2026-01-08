import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateInfoLokasiTable1729999994090 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS info_lokasi (
                id SERIAL PRIMARY KEY,
                provinsi_id INTEGER NOT NULL,
                kabupaten_id INTEGER NOT NULL,
                nama_lokasi VARCHAR(255) NOT NULL,
                deskripsi TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                created_by INTEGER,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_by INTEGER,
                CONSTRAINT fk_provinsi FOREIGN KEY (provinsi_id) 
                    REFERENCES master_data.provinsi(id) 
                    ON DELETE CASCADE,
                CONSTRAINT fk_kabupaten FOREIGN KEY (kabupaten_id) 
                    REFERENCES master_data.kabupaten(id) 
                    ON DELETE CASCADE,
                CONSTRAINT fk_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
                CONSTRAINT fk_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE info_lokasi
        `);
    }

}
