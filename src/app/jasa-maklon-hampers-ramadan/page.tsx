import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import HampersRamadanCalculator from '@/components/hampers-ramadan/HampersRamadanCalculator';
import HampersRamadanCtaLink from '@/components/hampers-ramadan/HampersRamadanCtaLink';
import styles from '@/components/hampers-ramadan/HampersRamadan.module.css';

const PAGE_PATH = '/jasa-maklon-hampers-ramadan/';
const PAGE_URL = 'https://dreamlab.id/jasa-maklon-hampers-ramadan/';
const HERO_IMAGE_PATH = '/images/jasa-maklon-hampers-ramadan/hero-hampers-ramadan-2027.webp';
const HERO_IMAGE_URL = `https://dreamlab.id${HERO_IMAGE_PATH}`;

// Preview safeguard: pertahankan noindex selama belum ada approval publikasi.
// Saat publikasi disetujui: ubah menjadi `true`, hapus `/jasa-maklon-hampers-ramadan`
// dari `noindexOnlyPaths` di `src/lib/seo-url-policy.ts`, dan tambahkan ke `staticRoutes`
// di `src/app/sitemap.ts`.
const IS_PUBLISHED_FOR_INDEXING = true;

const PAGE_TITLE = 'Jasa Maklon Hampers Ramadan 2027 Custom Brand | Dreamlab';
const PAGE_DESCRIPTION =
  'Maklon hampers skincare, bodycare dan parfum Ramadan 2027 bersama Dreamlab. Konsultasikan custom formula, kemasan, MOQ dan harga produksi.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Dreamlab',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: HERO_IMAGE_URL,
        width: 1672,
        height: 941,
        alt: 'Ilustrasi konsep hampers Ramadan 2027 custom brand dengan rangkaian skincare, bodycare, dan parfum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [HERO_IMAGE_URL],
  },
  robots: IS_PUBLISHED_FOR_INDEXING
    ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    : 'noindex, nofollow',
};

const FAQ_ITEMS = [
  {
    question: 'Apakah bisa menggunakan logo brand sendiri?',
    answer: 'Ya, konsep desain dan identitas merek dapat disesuaikan dengan brief dan ketentuan proyek.',
  },
  {
    question: 'Apakah skincare dan parfum bisa digabungkan?',
    answer:
      'Kombinasi lintas kategori dapat dikonsultasikan dengan mempertimbangkan MOQ, pengemasan dan persyaratan masing-masing produk.',
  },
  {
    question: 'Apakah tersedia formula siap produksi?',
    answer:
      'Pilihan formula siap produksi dapat didiskusikan bersama tim Dreamlab sebagai alternatif pengembangan formula baru.',
  },
  {
    question: 'Apakah bisa memesan sampel terlebih dahulu?',
    answer:
      'Ya, tersedia layanan sampling. Biaya, revisi dan ketentuan paket perlu dikonfirmasi saat konsultasi.',
  },
  {
    question: 'Apakah produksi pasti selesai sebelum Ramadan?',
    answer:
      'Jadwal tidak dapat dijamin tanpa evaluasi formula, kemasan, legalitas dan kapasitas produksi. Konfirmasikan target penyelesaian sejak awal.',
  },
];

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'id-ID',
      isPartOf: { '@id': 'https://dreamlab.id/#website' },
      about: { '@id': 'https://dreamlab.id/#organization' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: HERO_IMAGE_URL,
        width: 1672,
        height: 941,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://dreamlab.id/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: 'https://dreamlab.id/services/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jasa Maklon Hampers Ramadan 2027',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Jasa Maklon Hampers Ramadan 2027',
      serviceType: 'Maklon kosmetik untuk hampers Ramadan',
      url: PAGE_URL,
      provider: { '@id': 'https://dreamlab.id/#organization' },
      areaServed: { '@type': 'Country', name: 'Indonesia' },
      description:
        'Pengembangan dan produksi skincare, bodycare dan parfum untuk hampers custom brand sesuai kebutuhan proyek.',
      image: HERO_IMAGE_URL,
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function JasaMaklonHampersRamadanPage() {
  return (
    <div className={styles.root} data-page-path={PAGE_PATH}>
      <JsonLd data={pageSchema} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services/">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Jasa Maklon Hampers Ramadan 2027</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrow}>RAMADAN 2027 · YOUR DREAM BRAND</span>
              <h1>
                Jasa Maklon Hampers Ramadan 2027: Skincare, Bodycare dan Parfum Custom Brand
              </h1>
              <p className={styles.heroLead}>
                Hadirkan koleksi Ramadan dengan karakter brand Anda. Eksplorasi formula, pilihan
                produk, kemasan dan estimasi modal produksi bersama Dreamlab.
              </p>
              <div className={styles.heroActions}>
                <HampersRamadanCtaLink
                  href="#kalkulator"
                  mode="anchor"
                  eventName="hampers_calculator_open"
                  ctaId="hampers_hero_calculator"
                  className={styles.btn}
                >
                  Cek Estimasi Harga
                </HampersRamadanCtaLink>
                <HampersRamadanCtaLink
                  href="/thankyou/google/"
                  eventName="hampers_cta_click"
                  ctaId="hampers_hero_offer"
                  message="Saya ingin meminta penawaran Jasa Maklon Hampers Ramadan 2027 custom brand bersama Dreamlab."
                  className={styles.btnSecondary}
                >
                  Minta Penawaran
                </HampersRamadanCtaLink>
              </div>
            </div>

            <figure className={styles.heroMedia}>
              <Image
                src={HERO_IMAGE_PATH}
                alt="Ilustrasi konsep gift box hampers Ramadan 2027 custom brand warna biru dan pita oranye berisi serum, krim, body lotion, dan parfum"
                width={1672}
                height={941}
                priority
                sizes="(max-width: 900px) 100vw, 440px"
                className={styles.heroImg}
              />
              <figcaption className={styles.heroCaption}>
                Ilustrasi konsep kemasan hampers custom brand Ramadan 2027 (skincare, bodycare
                &amp; parfum).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <article className={styles.layout}>
        <p>
          Dreamlab (PT Karya Impian Laboratoris) adalah perusahaan manufaktur kosmetik di Surabaya,
          Jawa Timur, dengan positioning Juaranya Formula. Melalui layanan One Stop Maklon
          Services, Dreamlab membantu brand owner mengembangkan produk skincare, bodycare dan
          parfum yang dapat dikombinasikan menjadi hampers Ramadan sesuai identitas brand dan
          kebutuhan pasar.
        </p>
        <p>
          Bagi Anda yang ingin menghadirkan koleksi eksklusif Ramadan 2027, maklon hampers
          memungkinkan Anda merancang rangkaian produk dengan formula, aroma, ukuran dan konsep
          kemasan yang sesuai dengan positioning bisnis. Tidak hanya untuk brand kecantikan, konsep
          ini juga dapat dikembangkan untuk kebutuhan corporate gift, agency dan merchandise
          perusahaan.
        </p>
        <p>
          Konsultasikan jenis produk, jumlah pesanan, target anggaran dan jadwal produksi bersama
          Dreamlab untuk mendapatkan penawaran yang sesuai.
        </p>

        <section className={styles.articleSection}>
          <h2>Ringkasan layanan maklon hampers Ramadan 2027</h2>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Informasi</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Produsen</td>
                  <td>Dreamlab – PT Karya Impian Laboratoris</td>
                </tr>
                <tr>
                  <td>Lokasi</td>
                  <td>Surabaya, Jawa Timur, Indonesia</td>
                </tr>
                <tr>
                  <td>Kategori produk</td>
                  <td>Skincare, bodycare dan parfum</td>
                </tr>
                <tr>
                  <td>Konsep layanan</td>
                  <td>One Stop Maklon Services; 1 Client, 1 Formula</td>
                </tr>
                <tr>
                  <td>Standar produksi</td>
                  <td>CPKB Grade A; pendampingan BPOM dan Halal</td>
                </tr>
                <tr>
                  <td>MOQ dan harga</td>
                  <td>Berdasarkan formula, SKU, kemasan dan quotation</td>
                </tr>
                <tr>
                  <td>Konsultasi</td>
                  <td>Gratis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.articleSection}>
          <h2>Apa itu jasa maklon hampers Ramadan?</h2>
          <p>
            Jasa maklon hampers Ramadan adalah layanan pengembangan dan produksi produk yang
            dirancang untuk dijual atau diberikan dalam bentuk paket hadiah dengan identitas merek
            sendiri. Pada kategori kosmetik, layanan ini mencakup pemilihan formula, pengembangan
            sampel, desain kemasan, pendampingan legalitas dan produksi sesuai kesepakatan.
            Kebutuhan gift box dan perakitan paket dibahas berdasarkan proyek.
          </p>
          <p>
            Berbeda dengan membeli hampers siap jual, maklon memberikan ruang bagi brand untuk
            menentukan karakter produk. Brand dapat memilih produk yang saling melengkapi,
            mengatur target harga jual, dan menciptakan pengalaman gifting yang selaras dengan
            identitasnya.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Pilihan produk maklon hampers Ramadan 2027</h2>

          <h3>1. Hampers skincare: rangkaian perawatan wajah</h3>
          <p>
            Skincare set cocok untuk brand yang ingin memperkenalkan beberapa SKU dalam satu
            transaksi. Pilih rangkaian berdasarkan kebutuhan konsumen, misalnya hidrasi, perawatan
            skin barrier atau rutinitas harian. Hindari menggabungkan produk hanya karena ingin
            menambah isi paket; pastikan fungsi dan petunjuk penggunaannya saling mendukung.
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Konsep</th>
                  <th scope="col">Kombinasi produk</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Daily Glow Set</td>
                  <td>Facial wash, serum, moisturizer</td>
                </tr>
                <tr>
                  <td>Skin Barrier Set</td>
                  <td>Gentle cleanser, hydrating toner, moisturizer</td>
                </tr>
                <tr>
                  <td>Daily Protection Set</td>
                  <td>Moisturizer, sunscreen</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure className={styles.conceptFigure}>
            <Image
              src="/images/jasa-maklon-hampers-ramadan/konsep-hampers-skincare-ramadan.webp"
              alt="Ilustrasi konsep hampers skincare Ramadan custom brand berisi gentle facial wash, hydrating toner, brightening serum, dan hydrating moisturizer"
              width={1672}
              height={941}
              sizes="(max-width: 768px) 100vw, 900px"
              className={styles.conceptImg}
            />
            <figcaption className={styles.conceptCaption}>
              <span>Ilustrasi konsep set hampers skincare (Facial Wash, Toner, Serum, Moisturizer).</span>
              <Link href="/produk/skincare/" className={styles.inlineLink}>
                Lihat katalog maklon skincare &rarr;
              </Link>
            </figcaption>
          </figure>

          <h3>2. Hampers bodycare: personal care dan self-care</h3>
          <p>
            Bodycare set dapat menjadi pilihan untuk hadiah yang fungsional. Brand dapat
            mengembangkan keselarasan aroma, tekstur dan desain antarsku untuk memberikan
            pengalaman pemakaian yang konsisten.
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Konsep</th>
                  <th scope="col">Kombinasi produk</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Home Spa Ritual</td>
                  <td>Body scrub, body wash, body butter</td>
                </tr>
                <tr>
                  <td>Daily Bodycare</td>
                  <td>Body wash, body lotion, body mist</td>
                </tr>
                <tr>
                  <td>Hand Care Set</td>
                  <td>Hand wash, hand cream</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure className={styles.conceptFigure}>
            <Image
              src="/images/jasa-maklon-hampers-ramadan/konsep-hampers-bodycare-ramadan.webp"
              alt="Ilustrasi konsep hampers bodycare Ramadan custom brand berisi body wash, body scrub, body lotion, dan body butter"
              width={1672}
              height={941}
              sizes="(max-width: 768px) 100vw, 900px"
              className={styles.conceptImg}
            />
            <figcaption className={styles.conceptCaption}>
              <span>Ilustrasi konsep set hampers bodycare (Body Wash, Body Scrub, Lotion, Butter).</span>
              <Link href="/produk/bodycare/" className={styles.inlineLink}>
                Lihat katalog maklon bodycare &rarr;
              </Link>
            </figcaption>
          </figure>

          <h3>3. Hampers parfum: discovery set dan signature scent</h3>
          <p>
            Fragrance set memungkinkan konsumen mencoba beberapa karakter aroma atau membawa
            wewangian favorit dalam ukuran berbeda. Pilihan format meliputi discovery set, parfum
            dengan travel size, serta kombinasi parfum dan body mist. Konsultasikan konsentrasi
            wewangian, karakter notes, ukuran botol dan kompatibilitas kemasan.
          </p>
          <figure className={styles.conceptFigure}>
            <Image
              src="/images/jasa-maklon-hampers-ramadan/konsep-hampers-parfum-ramadan.webp"
              alt="Ilustrasi konsep hampers parfum Ramadan custom brand berisi eau de parfum 50 mL, travel size 10 mL, dan fragrance mist 100 mL"
              width={1672}
              height={941}
              sizes="(max-width: 768px) 100vw, 900px"
              className={styles.conceptImg}
            />
            <figcaption className={styles.conceptCaption}>
              <span>Ilustrasi konsep hampers parfum (Eau de Parfum, Travel Size, Fragrance Mist).</span>
              <Link href="/produk/parfum/" className={styles.inlineLink}>
                Lihat katalog maklon parfum &rarr;
              </Link>
            </figcaption>
          </figure>

          <h3>4. Corporate hampers dengan custom logo</h3>
          <p>
            Perusahaan dan agency dapat mengembangkan produk kecantikan sebagai hadiah karyawan,
            apresiasi pelanggan atau mitra bisnis. Hand lotion, hand cream dan parfum merupakan
            contoh produk yang dapat dipertimbangkan. Identitas visual, aroma dan anggaran dapat
            disesuaikan dengan brief perusahaan.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Berapa harga maklon hampers Ramadan 2027?</h2>
          <p>
            Harga maklon hampers ditentukan berdasarkan jumlah SKU, formula, gramasi, jumlah
            produksi, kemasan primer dan gift box. Dreamlab memberikan penawaran berdasarkan
            spesifikasi proyek, sehingga tidak ada satu harga yang berlaku untuk seluruh konsep
            hampers.
          </p>
          <p>
            Sebagai ilustrasi perencanaan anggaran, berikut simulasi hampers berisi tiga produk.
            Angka ini merupakan asumsi, bukan daftar harga atau quotation Dreamlab.
          </p>

          <HampersRamadanCalculator />

          <p>
            Simulasi belum mencakup biaya pemasaran, administrasi marketplace, pajak, pengiriman,
            biaya pengembangan atau legalitas tambahan apabila berlaku. Margin kotor bukan laba
            bersih. Untuk mengetahui biaya aktual, ajukan brief produksi kepada tim Dreamlab.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Berapa MOQ maklon hampers di Dreamlab?</h2>
          <p>
            MOQ ditentukan untuk setiap SKU berdasarkan formula, jenis kemasan dan ketentuan
            produksi. Jumlah hampers tidak selalu sama dengan jumlah unit yang harus diproduksi.
            Sebagai contoh, 500 hampers berisi tiga SKU membutuhkan 1.500 unit produk apabila
            masing-masing SKU tersedia sebanyak 500 unit. Contoh ini bukan jaminan MOQ untuk semua
            formula.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Bagaimana memilih formula dan kemasan agar hampers siap dipasarkan?</h2>
          <p>
            Mulailah dari target konsumen dan harga jual, lalu tentukan jumlah SKU serta manfaat
            utama setiap produk. Untuk proyek dengan waktu terbatas, pertimbangkan formula siap
            produksi dan kemasan yang tersedia. Formula baru atau kemasan khusus dapat membutuhkan
            waktu pengembangan tambahan.
          </p>
          <p>
            Perhatikan pula kesesuaian bahan kemasan dengan formula, stabilitas produk, risiko
            kebocoran saat distribusi, dimensi gift box, serta informasi label yang diwajibkan.
            Konfirmasi pengujian dan persyaratan legalitas dengan tim teknis sebelum melakukan
            finalisasi.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Kapan harus mulai produksi hampers Ramadan 2027?</h2>
          <p>
            Persiapan sebaiknya dimulai sekarang, pada akhir Desember 2026, karena pengembangan
            formula, sampling, pengadaan kemasan, legalitas dan produksi membutuhkan waktu. Mintalah
            jadwal tertulis berdasarkan target barang siap dikirim. Jangan menetapkan tanggal
            peluncuran sebelum kapasitas dan tahapan proyek dikonfirmasi.
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Tahapan</th>
                  <th scope="col">Fokus pekerjaan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Perencanaan</td>
                  <td>Brief produk, target harga jual, kuantitas dan jadwal</td>
                </tr>
                <tr>
                  <td>Pengembangan</td>
                  <td>Pemilihan formula, sampling dan approval</td>
                </tr>
                <tr>
                  <td>Finalisasi</td>
                  <td>Kemasan, quotation dan persyaratan legalitas</td>
                </tr>
                <tr>
                  <td>Produksi</td>
                  <td>Manufaktur, quality control dan pengiriman</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.articleSection}>
          <h2>Mengapa memilih Dreamlab untuk maklon hampers Ramadan?</h2>
          <p>
            Dreamlab, Juaranya Formula, menggabungkan keahlian pengembangan formula, standar
            manufaktur dan ekosistem pendampingan bisnis agar brand owner dapat merencanakan produk
            dengan lebih terarah.
          </p>

          <h3>1 Client, 1 Formula</h3>
          <p>
            Dreamlab mengedepankan pengembangan formula sesuai karakter dan kebutuhan klien. Konsep
            ini membantu brand membangun diferensiasi melalui pilihan bahan aktif, tekstur, aroma
            dan pengalaman penggunaan. Ketentuan kepemilikan atau eksklusivitas formula mengikuti
            perjanjian proyek.
          </p>

          <h3>CPKB Grade A, BPOM dan Halal</h3>
          <p>
            Dreamlab mengedepankan fasilitas produksi berstandar CPKB Grade A serta pendampingan
            pengurusan BPOM dan sertifikasi Halal sesuai ketentuan yang berlaku. Status legalitas
            setiap produk perlu dipastikan sebelum dipasarkan.
          </p>

          <h3>One Stop Maklon Services</h3>
          <p>
            Konsultasi, pengembangan formula, sampling, desain kemasan, legalitas hingga produksi
            dapat direncanakan melalui satu partner maklon. Cakupan pekerjaan dan biaya disepakati
            sesuai kebutuhan proyek.
          </p>

          <h3>Beauty Academy, Community dan After-Sales Support</h3>
          <p>
            Dreamlab mendukung perjalanan bisnis brand owner melalui Beauty Academy, komunitas
            bisnis dan pendampingan setelah produksi. Ekosistem ini membantu klien memperluas
            wawasan bisnis, membangun jaringan, serta mendiskusikan peluang pengembangan produk
            berikutnya.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>Cara mendapatkan penawaran maklon hampers Ramadan</h2>
          <p>
            <Link href="/contact-us/" className={styles.inlineLink}>
              Hubungi Dreamlab
            </Link>{' '}
            dengan informasi jenis produk yang diinginkan, jumlah SKU, target jumlah hampers,
            referensi kemasan, anggaran dan tanggal barang dibutuhkan. Tim Dreamlab dapat membantu
            mendiskusikan pilihan formula dan kelayakan proyek sebelum sampling dan finalisasi
            quotation.
          </p>
        </section>

        <section className={styles.articleSection}>
          <h2>FAQ jasa maklon hampers Ramadan 2027</h2>
          {FAQ_ITEMS.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        <section className={styles.articleSection}>
          <h2>Siapkan hampers Ramadan 2027 bersama Dreamlab</h2>
          <p>
            Jangan hanya mengandalkan diskon untuk meningkatkan nilai transaksi Ramadan. Hadirkan
            rangkaian produk yang relevan bagi konsumen dan memiliki karakter sesuai identitas brand
            Anda. Konsultasikan formula, MOQ, kemasan, estimasi HPP dan jadwal produksi bersama
            Dreamlab.
          </p>
          <p>Konsultasi brand tepat bersama Dreamlab. Dreamlab, Juaranya Formula.</p>
        </section>

        <section className={styles.closing}>
          <h2>Ready to Create Your Ramadan Collection?</h2>
          <p>Konsultasikan formula, MOQ, kemasan dan target anggaran Anda.</p>
          <HampersRamadanCtaLink
            href="/thankyou/google/"
            eventName="hampers_cta_click"
            ctaId="hampers_closing_cta"
            message="Saya siap mendiskusikan koleksi Jasa Maklon Hampers Ramadan 2027 (formula, MOQ, kemasan, dan anggaran) bersama Dreamlab."
            className={styles.btn}
          >
            Konsultasi &amp; Minta Penawaran Harga
          </HampersRamadanCtaLink>
        </section>
      </article>
    </div>
  );
}
