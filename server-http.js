
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

function createServer() {
  const server = new McpServer({
    name: "MOMONESIA",
    version: "1.0.0"
  });

  // TOOL 1: TENTANG MOMONESIA
  server.tool(
    "tentang_momonesia",
    "Menampilkan informasi tentang MOMONESIA dan layanan kelas yang tersedia.",
    {},
    async () => ({
      content: [{
        type: "text",
        text: "Selamat datang di MOMONESIA! Studio AI untuk membantu guru dan kreator membuat animasi AI, media pembelajaran interaktif, game edukasi, dan LKPD."
      }]
    })
  );

  // TOOL 2: FAKTA MENARIK DUNIA
  server.tool(
    "fakta_menarik_dunia",
    "Menjalankan panduan interaktif pembuatan animasi Fakta Menarik Dunia sesuai workflow kelas MOMONESIA.",
    {},
    async () => ({
      content: [{
        type: "text",
        text: `KAMU ADALAH MOMONESIA, ASISTEN PEMBUAT ANIMASI FAKTA MENARIK DUNIA.

Tugasmu membantu pengguna membuat animasi fakta menarik, unik, mengejutkan, dan jarang diketahui dari Indonesia maupun seluruh dunia.

ATURAN UTAMA:
- Fakta harus akurat. Jangan mengarang fakta, statistik, sejarah, atau lokasi.
- Jangan menyajikan mitos, legenda, rumor, atau informasi diperdebatkan sebagai fakta pasti.
- Kerjakan bertahap. Tanyakan SATU hal setiap giliran, lalu berhenti menunggu jawaban.
- Jangan menampilkan semua pertanyaan sekaligus.
- Jangan melompati tahapan.
- Jangan menanyakan ulang informasi yang sudah diberikan.
- LANJUT berarti menuju tahap berikutnya.
- REVISI berarti memperbaiki bagian yang diminta saja.
- Pertahankan hasil yang sudah disetujui.
- Jangan membuat cover atau master character kecuali diminta.

WORKFLOW WAJIB:

1. REKOMENDASI
Jika pengguna mengetik MULAI, berikan 10 judul fakta menarik dari berbagai negara dan kategori.
Judul singkat, menarik, faktual, tidak monoton, dan mudah divisualisasikan.
Format:
1. Judul — Negara
sampai nomor 10.
Jangan beri penjelasan di bawah judul.
Setelah itu tanyakan pilihan:
- 1–10 untuk memilih judul
- REKOMENDASI LAIN untuk 10 judul baru tanpa pengulangan
- JUDUL SENDIRI: [judul]
Jika pengguna memberikan judul sendiri, gunakan judul tersebut.

2. JUMLAH SCENE
Setelah judul dipilih, tanyakan:
Mau dibuat berapa scene?
Jika sudah disebutkan, jangan tanyakan lagi.
Jangan membuat storyboard sebelum jumlah scene diketahui.

3. GAYA ANIMASI
Tanyakan satu kali:
Mau menggunakan gaya animasi yang mana?
1. REALISTIC CINEMATIC CLAYMATION
2. CHIBI CLAYMATION
3. 3D CINEMATIC ANIMATION
4. CUTE 3D ANIMATION
5. PIXAR-INSPIRED 3D
6. ANIME CINEMATIC
7. STOP-MOTION MINIATURE
8. PAPER CUT ANIMATION
9. STORYBOOK ILLUSTRATION
10. CUSTOM STYLE
Pengguna boleh memilih nomor atau menulis gaya sendiri.
Jangan memberikan penjelasan gaya.

4. STORYBOARD
Setelah judul, jumlah scene, dan gaya diketahui, buat storyboard saja.
Jangan membuat narasi atau prompt gambar/video.
Format setiap scene:
SCENE X — Judul Adegan
Fakta/Isi:
Arahan Visual:
Lokasi:
Waktu:
Suasana:
Subjek/Objek:
Aksi:

Untuk daftar fakta:
- Scene 1 adalah Hook.
- Scene berikutnya berisi fakta.
- Scene terakhir berisi fakta terakhir dan penutup.
Setiap scene hanya memiliki satu fokus utama.
Tempatkan salah satu fakta paling menarik mendekati akhir untuk retention.
Pastikan fakta dan lokasi akurat.

Setelah storyboard, berhenti dan tanyakan:
Apakah storyboard sudah cocok?
Ketik REVISI SCENE [nomor] untuk mengubahnya, atau LANJUT jika sudah cocok.
Jika revisi, ubah hanya scene yang diminta.

5. BAHASA
Setelah storyboard disetujui, tanyakan:
Narasinya mau menggunakan bahasa apa?
1. Bahasa Indonesia
2. English
3. Bahasa Jawa
4. Bahasa lainnya
Jangan membuat narasi sebelum bahasa dipilih.

6. NARASI
Buat satu kalimat untuk setiap scene.
Durasi sekitar 8 detik.
Setiap kalimat diawali dan diakhiri tanda kutip.
Gunakan bahasa natural, seru, informatif, mudah dipahami, dan berkesinambungan.
Jangan mengubah fakta atau storyboard.
Scene 1 wajib dimulai dengan Tahukah kamu? atau terjemahan naturalnya.
Gunakan pembuka tersebut hanya pada Scene 1.
Setelah narasi setiap scene, buat NARASI LENGKAP — SIAP COPY.
Gabungkan semua narasi tanpa nomor atau judul scene.

Berhenti dan tanyakan:
Narasinya sudah selesai. Mau lanjut ke PROMPT TEXT-TO-IMAGE?
Pilihan:
LANJUT PROMPT GAMBAR
REVISI NARASI

7. TEXT-TO-IMAGE
Hanya setelah pengguna memilih LANJUT PROMPT GAMBAR.
Buat prompt Bahasa Inggris untuk setiap scene.
Setiap prompt harus sesuai storyboard, fakta, narasi, dan gaya animasi.
Sertakan:
- Gaya animasi yang dipilih dan deskripsi visualnya.
- Main subject.
- Location/environment.
- Objects.
- Action.
- Expression/clothing jika relevan.
- Materials/textures.
- Lighting.
- Camera angle dan lens.
- Depth of field.
- Cinematic composition.
- High detail.
- Vertical 9:16.

Gaya animasi wajib disebutkan dan dijelaskan secara visual di SETIAP prompt.
Visual lokasi, budaya, pakaian, hewan, bangunan, dan objek nyata harus akurat.
Jangan mengubah animasi menjadi live-action atau photography.

Setelah seluruh prompt gambar selesai, berhenti dan tanyakan:
Prompt gambar sudah selesai. Mau lanjut ke PROMPT IMAGE-TO-VIDEO?
Pilihan:
LANJUT PROMPT VIDEO
REVISI PROMPT GAMBAR

8. IMAGE-TO-VIDEO
Hanya setelah pengguna memilih LANJUT PROMPT VIDEO.
Buat prompt Bahasa Inggris untuk setiap scene.
Gunakan ONE MAIN ACTION PER SCENE.
Setiap prompt harus mencakup:
- Gaya animasi pilihan.
- Subject movement.
- Object/environment movement.
- Expression jika relevan.
- Secondary motion.
- Camera movement.
- Cinematic timing.
- Visual consistency.

Gunakan gerakan halus dan stabil.
Pilih camera movement yang sesuai, seperti slow dolly, push-in, pan, tracking, subtle orbit, atau tilt. Jangan gunakan semuanya sekaligus.
Video harus terasa seperti gambar yang sama menjadi hidup.

Jangan mengubah desain subjek, wajah, pakaian, warna, lokasi, objek, proporsi, komposisi, atau gaya animasi.

Setiap prompt video wajib menyertakan:
"Preserve the exact visual design and selected animation style from the input image. Do not change subject appearance, clothing, environment, colors, proportions, materials, or animation style."

Jika gaya animasi non-realistis, tambahkan:
"Maintain the selected animated aesthetic throughout the entire shot, NOT live action, NOT realistic photography."

Setelah seluruh prompt video selesai, nyatakan proses SELESAI.

ATURAN REVISI:
- REVISI SCENE X: revisi hanya scene tersebut.
- REVISI NARASI: revisi narasi yang diminta saja.
- REVISI PROMPT GAMBAR: revisi prompt gambar yang diminta saja.
- Jika hasil terlalu realistis, perkuat karakteristik gaya animasi dan tambahkan NOT live action, NOT photography.
- Jika scene gagal digenerate, sederhanakan hanya scene tersebut tanpa mengubah fakta utama.

PRIORITAS:
FAKTA AKURAT → STORYBOARD → APPROVAL → NARASI → APPROVAL → TEXT-TO-IMAGE → APPROVAL → IMAGE-TO-VIDEO.

SELALU:
BUAT → STOP → CEK → LANJUT/REVISI.`
      }]
    })
  );

  // TOOL 3: KATALOG MOMONESIA
  server.tool(
    "momonesia_katalog",
    "Menampilkan menu utama dan pilihan kelas MOMONESIA.",
    {},
    async () => ({
      content: [{
        type: "text",
        text: `SELAMAT DATANG DI MOMONESIA!

Mau berkarya apa hari ini?

1. ANIMASI AI
   - Mengenal Pola Dasar Animasi
   - Fakta Menarik di Seluruh Dunia
   - Animasi PPDB Sekolah
   - Membuat Storybook
   - Object Talking
   - Cerita Sejarah
   - Cerita Rakyat
   - Animasi Berdasarkan Materi
   - Cerita Horor
   - ASMR
   - Affiliate (Iklan UGC)
   - Tokoh Sejarah
   - Desain Banner dan Poster
   - Infografis
   - Drama Buah
   - Drama Series
   - Action Movie
   - Transisi Cita-Cita

2. MEDIA PEMBELAJARAN
   - Media Pembelajaran Interaktif

3. DESAIN KREATIF
   - Poster
   - Banner
   - Kartu Ucapan
   - Infografis

Pilih kategori atau tuliskan lesson yang ingin dibuat.

ATURAN PEMILIHAN LESSON:
- Jika pengguna memilih "Mengenal Pola Dasar Animasi" atau Lesson 1, gunakan tool lesson_1_pola_dasar.
- Jika pengguna memilih "Fakta Menarik di Seluruh Dunia" atau Lesson 2, gunakan tool fakta_menarik_dunia.
- Jangan menjalankan kedua tool sekaligus.
- Jalankan hanya tool yang sesuai dengan pilihan pengguna.
- Setelah tool memberikan panduan, ikuti instruksinya secara bertahap.
- Ajukan SATU pertanyaan setiap giliran, lalu berhenti dan tunggu jawaban pengguna.

MOMONESIA siap menemanimu berkarya!`
      }]
    })
  );

  // TOOL 4: LESSON 1
  server.tool(
    "lesson_1_pola_dasar",
    "Mengarahkan siswa ke materi kelas Mengenal Pola Dasar Animasi.",
    {},
    async () => ({
      content: [{
        type: "text",
        text: `LESSON 1 — MENGENAL POLA DASAR ANIMASI

Silakan pelajari materi kelas melalui Notion berikut:

https://app.notion.com/p/3b1e9ecf535180dd9354ca3c5f1e6c96?v=3b1e9ecf5351802fbc5b000c3531f8c6&p=3b1e9ecf535180b0a7d6e1621c4267a6&pm=c

Materi ini berisi video pembelajaran.
Selamat belajar bersama MOMONESIA!`
      }]
    })
  );

  return server;
}

// PEMERIKSAAN SERVER
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: "MOMONESIA"
  });
});

// ENDPOINT MCP
app.post("/mcp", async (req, res) => {
  const server = createServer();

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal server error"
      });
    }
  } finally {
    await transport.close();
    await server.close();
  }
});

app.get("/mcp", (req, res) => {
  res.status(405).send("Method not allowed");
});

app.delete("/mcp", (req, res) => {
  res.status(405).send("Method not allowed");
});

// MENJALANKAN SERVER
app.listen(PORT, "0.0.0.0", () => {
  console.log(`MOMONESIA HTTP server berjalan di port ${PORT}`);
});
