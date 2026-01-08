import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateHakTransmigranTable1730361259893
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS master_data.hak_transmigran(
              id SERIAL PRIMARY KEY,
              deskripsi TEXT NOT NULL,
              created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              created_by INT NOT NULL,
              updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
              updated_by INT NOT NULL,
              CONSTRAINT fk_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
              CONSTRAINT fk_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
            )
          `);

    // Insert hak transmigran data
    await queryRunner.query(`
            INSERT INTO master_data.hak_transmigran (deskripsi, created_by , updated_by) VALUES
            ('<p className="text-[22px] font-semibold">
                Memperoleh bantuan dari pemerintah berupa :
            </p>
            <p className="text-[18px]">
                Informasi seluas-luasnya tentang kesempatan kerja dan peluang usaha
                serta informasi lain tentang lokasi tujuan transmigrasi.
            </p>
            <ul className="list-decimal ml-7 text-[18px]">
                <li>Pendidikan dan pelatihan persiapan, perbekalan, dan pelayanan.</li>
                <li>Penempatan ke lokasi tujuan.</li>
                <li>
                Lahan usaha dan lahan tempat tinggal beserta rumah dengan status hak
                milik.
                </li>
                <li>Sarana produksi dan atau sarana usaha.</li>
                <li>Sanitasi dan sarana air bersih.</li>
                <li>Catu pangan (untuk jangka waktu tertentu).</li>
                <li>Bimbingan dan pelatihan untuk pengembangan usaha.</li>
                <li>Fasilitas pelayanan umum permukiman.</li>
                <li>Prasarana dan sarana pengolahan dan pemasaran hasil usaha.</li>
                <li>
                Bimbingan dan pelayanan sosial ke masyarakat dan administrasi
                pemerintah.
                </li>
            </ul>
            <p className="text-[22px] font-semibold mt-4">
                Kewajiban warga transmigran :
            </p>
            <ul className="list-decimal ml-7 text-[18px]">
                <li>
                Bertempat tinggal dan menetap di permukiman Transmigrasi yang telah
                diberikan.
                </li>
                <li>Menjaga keamanan dan ketertiban Masyarakat.</li>
                <li>Memelihara kelestarian lingkungan.</li>
                <li>
                Memelihara dan mengembangkan kegiatan usahanya secara berdaya guna dan
                berhasil guna.
                </li>
                <li>
                Mempertahankan dan memelihara pemilikan tanah dan asset produksinya.
                </li>
                <li>
                Memelihara hubungan serasi dengan Masyarakat setempat serta
                menghormati dan memperhatikan adat istiadatnya.
                </li>
                <li>Memenuhi ketentuan Ketransmigrasian.</li>
            </ul>
            <p className="text-[22px] font-semibold mt-4">
                Larangan warga transmigran :
            </p>
            <ul className="list-decimal ml-7 text-[18px]">
                <li>
                Menelantarkan rumah, lahan pekarangan dan fasilitas usaha pokok yang
                diberikan Pemerintah.
                </li>
                <li>
                Mengalihkan hak atas rumah, lahan pekarangan, dan lahan usaha yang
                diberikan oleh Pemerintah.
                </li>
                <li>
                Meninggalkan lokasi Transmigrasi selama 2 (dua) bulan berturut-turut
                tanpa izin tertulis dari Petugas yang berwenang.
                </li>
                <li>Melalaikan kewajiban sebagai Transmigran.</li>
                <li>Melakukan / terlibat dalam kegiatan yang melanggar hukum.</li>
            </ul>
            <p className="text-[18px]">
                Dengan melakukan pendaftaran sebagai calon Transmigran Saya menyatakan
                bahwa telah membaca dan memahami ketentuan yang mengikat sebagai Warga
                Transmigran dan data yang Saya gunakan adalah sebenar-benarnya. Apabila
                dikemudian hari Saya terbukti melakukan pelanggaran dan / atau pemalsuan
                data dalam ketentuan sebagai Calon / Warga Transmigran, maka Saya
                bersedia diproses sesuai dengan ketentuan yang berlaku.
            </p>
            <h2 className="text-[30px] font-semibold mb-6 text-red-800">
                PENDAFTARAN MENJADI CALON TRANSMIGRAN TIDAK DIPUNGUT BIAYA!!!
            </h2>' , 1, 1)
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        DROP TABLE master_data.hak_transmigran
    `);
  }
}
