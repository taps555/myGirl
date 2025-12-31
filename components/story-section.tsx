"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export function StorySection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative py-20 md:py-32 w-full bg-background"
      >
        <div className="absolute inset-0 gradient-overlay pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center space-y-8">
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6 max-w-2xl"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Cerita Kita
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              Hahaha cerita awal kenal sampai sekarang bisa pacaran lagii sama
              dia
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-all duration-300 mt-6"
            >
              Baca Cerita Kita
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-h-[90vh] max-w-2xl bg-card/95 backdrop-blur-sm rounded-xl overflow-hidden flex flex-col border border-border/30"
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-foreground/10 rounded-lg transition-colors z-10"
              aria-label="Close story"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1 p-6 md:p-8 space-y-6">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Cerita Kita
              </h3>

              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Pas awal pacaran itu masih zaman SMP kelas 7, masih bocil
                  parah hahahaha. Sebenarnya cinta SMP itu ya cinta monyet, dan
                  jujur saja waktu pertama kali nembak dia pun karena dipaksa
                  teman-teman. Katanya, “Ayo tembak saja, dia cantik,”
                  blablabla… akhirnya ikut-ikutan juga hahaha.
                </p>
                <p>
                  Terus saat itu langsung ku nyatakan perasaan ke Nisfah. Dari
                  situ kami berpacaran sampai kelas 3 SMP. Selama pacaran dari
                  kelas 7 sampai kelas 9, banyak banget pelajaran hidup yang
                  bisa diambil, karena ya pasti ada lika-likunya. Walaupun masih
                  bocil juga sih hahaha. Orang bilang air kencing belum lurus
                  tapi sudah pacaran, tapi ya sudahlah, dijadikan pembelajaran
                  saja.
                </p>
                <p>
                  Nah, pas kelas 3 SMP terjadi satu kesalahan dari dia yang
                  akhirnya bikin kami putus. Tapi setelah putus, aku dan Nisfah
                  masih berteman baik, karena masih satu circle sama teman-teman
                  SMP, jadi masih sering ketemu juga.
                </p>
                <p>
                  Kurang lebih enam tahun kami cuma sebatas teman. Sampai
                  akhirnya di tahun 2024, sekitar bulan Agustus, aku dan Nisfah
                  tiba-tiba sering kontak-kontakan lagi, bahkan sampai video
                  call. Jujur aku sendiri tidak ngerti kenapa bisa begitu, tapi
                  ya akhirnya kebawa arus. Setiap pulang dari Surabaya, aku
                  selalu jalan sama Nisfah keliling Palu hahaha. Ada juga satu
                  lagu yang jadi kenangan manis, judulnya <i>Teruntuk Mia</i>.
                  Dari Matantimali sampai turun, itu lagu sering sekali kami
                  dengar.
                </p>
                <p>
                  Sebulan di Kota Palu, sampailah waktu di mana aku harus balik
                  lagi ke Surabaya. Rasanya cukup berat, karena harus LDR lagi.
                  Tapi lucunya, waktu itu kami belum pacaran, masih teman,
                  istilahnya HTS lah wkwk.
                </p>
                <p>
                  Sampai di Surabaya, sekitar dua bulan aku di sana. Hubunganku
                  sama Nisfah ternyata kandas lagi karena dia buat ulah. Mau
                  dibilang putus juga tidak bisa, karena memang tidak
                  pacaran—HTS lagi hahaha. Tapi saat itu sebenarnya aku tidak
                  benar-benar ninggalin dia, cuma ngasih jeda dan jarak saja,
                  supaya sama-sama tenang dan tidak saling komunikasi dulu.
                </p>
                <p>
                  Sekitar tiga bulan kami tidak kontak-kontakan. Sampai suatu
                  hari Nisfah seminar proposal D3. Aku iseng ucapin selamat, eh
                  malah jadi chat-chatan lagi wkwk. Di situ aku mikir, kayaknya
                  sudah cukup deh diam-diamnya. Akhirnya kami kontak lagi,
                  sampai aku balik ke Palu dan ketemu lagi sama Nisfah hahahaha.
                </p>
                <p>
                  Setiba di Palu, ya ketemu lagi sama Nisfah. Jalan-jalan
                  keliling Kota Palu, ke tempat first date, sampai ngerosting
                  orang yang lagi jalanin hidup sehat hahaha. Pulang ke Palu
                  kali ini terasa agak spesial, karena di sinilah kami mulai
                  mengubah cara berteman jadi lebih spesial. Bisa dibilang
                  pacaran lah ya… eh tapi ternyata pas mau pacaran juga tetap
                  ada dramanya.
                </p>
                <p>
                  Pas mau nembak Nisfah, aku nanya dulu, “Kamu sudah siap belum
                  buat hubungan serius?” Tapi dia malah jawab belum siap.
                  Deyummm… jujur itu bikin kaget dan kecewa, karena aku sudah
                  effort balik ke Palu dengan niat mau punya hubungan yang
                  jelas, bukan HTS lagi. Tapi dia jawabnya begitu.
                </p>
                <p>
                  Aku sebenarnya tidak terima, tapi mau bagaimana lagi. Malam
                  itu aku antar dia pulang ke kos, lalu aku izin pulang ke rumah
                  sekitar jam 12 malam. Eh dramanya lanjut, dia nangis entah
                  kenapa. Akhirnya baikan lagi, ngobrol panjang lebar,
                  bacot-bacotan juga hahaha. Besok paginya aku coba nyatain
                  perasaanku lagi dan bilang kalau aku benar-benar mau punya
                  hubungan yang jelas sama dia.
                </p>
                <p>
                  Aku nembak dia tanggal 15 Agustus 2025, dan YES… dia terima
                  hahaha. Ya iyalah, PDKT setahun, kalau masih bilang belum siap
                  juga, bisa-bisa saya bombar itu hahaha.
                </p>
                <p>
                  Dan sekarang sudah 4 bulan 16 hari pacaran, setelah PDKT
                  setahun karena sama-sama belum siap. Tapi sekarang sih sudah
                  siap, mau ku ajak nikah pun ayo-ayo saja wkwkwk. Walaupun aku
                  belum punya apa-apa, tapi its okay, aku bakal usahakan
                  semuanya buat pacarku sekarang ❤️
                </p>
                <p>
                  Pacarku sekarang lagi ulang tahun juga. Ini hadiah spesial
                  buat dia, walaupun cuma bisa ngasih lewat link karena kami
                  lagi LDR. Selamat ulang tahun, sayangkuuu, cintakuuuu. Semoga
                  panjang umur, selalu sehat, dan semua impianmu pelan-pelan
                  bisa tercapai. Aku selalu ada buat kamu 🤍
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
