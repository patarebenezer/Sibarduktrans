import { MigrationInterface, QueryRunner } from "typeorm";

export class Users1728991241476 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                nama VARCHAR(255) NOT NULL,
                no_telepon VARCHAR(20),
                email VARCHAR(255) NOT NULL,
                password VARCHAR(255) NOT NULL,
                provinsi_id INTEGER,
                kabupaten_id INTEGER,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT fk_provinsi FOREIGN KEY (provinsi_id) REFERENCES master_data.provinsi(id) ON DELETE SET NULL,
                CONSTRAINT fk_kabupaten FOREIGN KEY (kabupaten_id) REFERENCES master_data.kabupaten(id) ON DELETE SET NULL
            )
        `);

    // Insert user data
    await queryRunner.query(`
      INSERT INTO users (nama, email , password) VALUES
      ('admin', 'admin@gmail.com' , '$2a$08$fAd9pZY4R3ih5QKgD2T5c.Yov83nb0jlM5/n1mbmQ6F8v8q4z7lzC')
    `);

    // Notes : password is admin
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE users
          `);
  }
}
