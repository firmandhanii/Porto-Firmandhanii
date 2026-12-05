import type { Localized } from '../i18n/translations'

export type ProjectCategory = 'AI' | 'Trading' | 'Web' | 'Tools'

export interface Project {
  id: string
  title: string
  tagline: Localized
  description: Localized
  category: ProjectCategory
  techStack: string[]
  /** Repo name under your GitHub user. Omit for private/confidential work. */
  githubRepo?: string
  demoUrl?: string
  caseStudy: {
    problem: Localized
    solution: Localized
    architecture: Localized<string[]>
    results: Localized<string[]>
  }
}

/**
 * Image convention (all optional, missing files fall back automatically):
 *   public/images/projects/<id>/cover.webp     card cover, 3:2 (e.g. 1200x800)
 *   public/images/projects/<id>/shot-1.webp    case study screenshots, 16:10
 *   public/images/projects/<id>/shot-2.webp
 *   public/images/projects/<id>/shot-3.webp
 * Fallback cover: public/images/projects/<id>.svg
 */
export const SCREENSHOT_SLOTS = 3

export const projectImages = (id: string) => ({
  cover: `/images/projects/${id}/cover.webp`,
  fallback: `/images/projects/${id}.svg`,
  shots: Array.from({ length: SCREENSHOT_SLOTS }, (_, i) => `/images/projects/${id}/shot-${i + 1}.webp`),
})

export const projects: Project[] = [
  {
    id: 'askme',
    title: 'ASKME — Memo Reminder',
    tagline: {
      en: 'Internal memo reminder for PT Askrindo — ASK (Askrindo) + ME (Memo), or simply "ask me"',
      id: 'Pengingat memo internal PT Askrindo — ASK (Askrindo) + ME (Memo), atau "ask me"',
    },
    description: {
      en: 'Internal memo reminder app for PT Askrindo\'s Technology Information unit. Staff upload memo PDFs — scanned pages are read with OCR — and the app extracts the memo number, subject, effective date and people involved, classifies the memo type, and reminds the team H-7, H-1 and on the effective day itself. Each memo has a task checklist, a PIC, and status tracking; there is also an analytics page, Google Calendar sync of effective dates, and an AI "Ask" chat that answers only from the uploaded memos, with an optional RAG mode over Askrindo\'s knowledge base. It runs on an internal server over Tailscale with admin/staff login — no public demo.',
      id: 'Aplikasi pengingat memo internal untuk unit Technology Information PT Askrindo. Staf mengunggah PDF memo — halaman hasil scan dibaca dengan OCR — lalu aplikasi mengekstrak nomor memo, perihal, tanggal efektif dan orang yang terlibat, mengklasifikasikan jenis memo, dan mengingatkan tim pada H-7, H-1, dan hari-H. Setiap memo punya checklist tugas, PIC, dan pelacakan status; ada juga halaman analitik, sinkron Google Calendar untuk tanggal efektif, dan chat AI "Ask" yang menjawab hanya dari memo yang diunggah, dengan mode RAG opsional ke knowledge base Askrindo. Berjalan di server internal via Tailscale dengan login admin/staff — tanpa demo publik.',
    },
    category: 'Web',
    techStack: ['Python', 'Flask', 'SQLite', 'Waitress', 'Tesseract OCR', 'Google Calendar'],
    caseStudy: {
      problem: {
        en: 'Memo deadlines — retirements, resignations, mutations, long leave — were tracked by hand, so effective dates could pass unnoticed and follow-up work had no single place to live.',
        id: 'Tenggat memo — pensiun, resign, mutasi, cuti panjang — dilacak secara manual, sehingga tanggal efektif bisa terlewat tanpa disadari dan tindak lanjutnya tidak punya satu tempat yang jelas.',
      },
      solution: {
        en: 'One internal app: upload a memo PDF, let the parser extract its metadata and classify it, then get automatic reminders H-7, H-1 and on the day itself, with a per-memo checklist, PIC, and status that the whole unit can see.',
        id: 'Satu aplikasi internal: unggah PDF memo, biarkan parser mengekstrak metadata dan mengklasifikasikannya, lalu terima pengingat otomatis H-7, H-1, dan hari-H, dengan checklist, PIC, dan status per memo yang bisa dilihat seluruh unit.',
      },
      architecture: {
        en: ['Flask app served by Waitress on an internal server (port 5056), SQLite database (WAL mode)', 'PDF text via pypdf/pdfplumber; scanned pages and images read with Tesseract OCR (Indonesian + English, 300 DPI)', 'Reminders computed from the effective date (H-7, H-1, Hari-H by default, custom schedules per memo); a scheduler runs every 15 minutes and sends each due reminder once, at 07:00 WIB', 'AI Ask: an LLM (model MyASK via the internal 9Router gateway) answers only from memo data, with [M#] citations; optional RAG mode searches Askrindo\'s knowledge base via MCP', 'Google Calendar sync reconciles effective dates into all-day events every 15 minutes (only when configured); login with admin/staff roles, bcrypt passwords, 8-hour sessions and CSRF protection'],
        id: ['Aplikasi Flask disajikan Waitress di server internal (port 5056), database SQLite (mode WAL)', 'Teks PDF via pypdf/pdfplumber; halaman hasil scan dan gambar dibaca dengan Tesseract OCR (Indonesia + Inggris, 300 DPI)', 'Pengingat dihitung dari tanggal efektif (bawaan H-7, H-1, Hari-H, bisa diubah per memo); scheduler berjalan tiap 15 menit dan mengirim tiap pengingat yang jatuh tempo sekali, pukul 07:00 WIB', 'AI Ask: LLM (model MyASK via gateway 9Router internal) menjawab hanya dari data memo, dengan rujukan [M#]; mode RAG opsional mencari di knowledge base Askrindo via MCP', 'Sinkron Google Calendar merekonsiliasi tanggal efektif menjadi acara sehari penuh tiap 15 menit (hanya bila dikonfigurasi); login peran admin/staff, password bcrypt, sesi 8 jam, dan proteksi CSRF'],
      },
      results: {
        en: ['Runs in production on Askrindo\'s internal server for the Technology Information unit, serving reminders H-7, H-1 and on the effective day.', 'Internal app with login — no public demo or public repository; no time-saving figures are claimed.'],
        id: ['Berjalan produksi di server internal Askrindo untuk unit Technology Information, melayani pengingat H-7, H-1, dan hari-H.', 'Aplikasi internal dengan login — tanpa demo publik atau repositori publik; tidak mengklaim angka penghematan waktu.'],
      },
    },
  },
  {
    id: 'enterprise-rag',
    title: 'Enterprise RAG & MCP Gateway',
    tagline: {
      en: 'Internal knowledge retrieval via a custom MCP protocol',
      id: 'Temu-balik pengetahuan internal via protokol MCP kustom',
    },
    description: {
      en: 'Askrindo helpdesk staff answer the same policy, claims, and SOP questions every day, but the answers live in scattered internal documents. Enterprise RAG is the knowledge service behind that: it indexes Askrindo\'s internal documents into a searchable vector store and exposes one read-only search tool through a custom Model Context Protocol (MCP) gateway, so AI assistants can ask it questions and get answers grounded in the actual documents, with citations. Access is private — it runs on Askrindo\'s internal server, reachable only over the company Tailscale network or through a key-protected public gateway — and it can only read, never change anything. A second, helpdesk-focused MCP server on the same host adds tools for searching tickets, requests, problems, and tasks.',
      id: 'Staf helpdesk Askrindo menjawab pertanyaan polis, klaim, dan SOP yang sama setiap hari, tetapi jawabannya tersebar di dokumen internal yang terpisah-pisah. Enterprise RAG adalah layanan pengetahuan di balik itu: ia mengindeks dokumen internal Askrindo ke vector store yang bisa dicari, lalu menyediakan satu tool pencarian read-only melalui gateway Model Context Protocol (MCP) kustom, sehingga asisten AI bisa bertanya dan mendapat jawaban yang berdasar pada dokumen aslinya, lengkap dengan sitasi. Aksesnya privat — berjalan di server internal Askrindo, hanya bisa dijangkau lewat jaringan Tailscale perusahaan atau gateway publik yang dilindungi API key — dan hanya bisa membaca, tidak pernah mengubah apa pun. Server MCP kedua di host yang sama, khusus helpdesk, menambah tool untuk mencari tiket, request, problem, dan task.',
    },
    category: 'AI',
    techStack: ['Python', 'FastAPI', 'MCP', 'Qdrant'],
    caseStudy: {
      problem: {
        en: 'A helpdesk agent answering a policy or claims question had to hunt through policy documents, claim records, and SOPs stored in separate systems — slow, and easy to answer from memory instead of from the document.',
        id: 'Agen helpdesk yang menjawab pertanyaan polis atau klaim harus berburu dokumen polis, data klaim, dan SOP yang tersimpan di sistem yang berbeda-beda — lambat, dan gampang dijawab dari ingatan, bukan dari dokumennya.',
      },
      solution: {
        en: 'One internal RAG service: documents are indexed once into a vector store, and any AI client can search them through a single MCP tool that returns grounded answers with citations. A companion helpdesk MCP server exposes the ticket and request data the same way, so one assistant can answer from both knowledge and live ticket history.',
        id: 'Satu layanan RAG internal: dokumen diindeks sekali ke vector store, dan klien AI apa pun bisa mencarinya lewat satu tool MCP yang mengembalikan jawaban berdasar dokumen beserta sitasinya. Server MCP helpdesk pendamping mengekspos data tiket dan request dengan cara yang sama, sehingga satu asisten bisa menjawab dari pengetahuan sekaligus riwayat tiket yang sedang berjalan.',
      },
      architecture: {
        en: ['Document ingestion into a vector database; retrieval returns passages with citations, not free-form guesses', 'FastAPI service implementing the MCP protocol over Streamable HTTP at /mcp', 'One read-only tool on the RAG server (ask.rag.search); a companion helpdesk MCP server adds 13 read-only tools for tickets, requests, problems, and tasks', 'Exposed through a Cloudflare Tunnel with a per-person API key gateway (30 requests/min per key); the helpdesk server is Tailscale-only', 'Read-only by design: no tool can write, edit, or delete anything'],
        id: ['Ingestion dokumen ke vector database; retrieval mengembalikan potongan dokumen beserta sitasi, bukan tebakan bebas', 'Layanan FastAPI yang mengimplementasikan protokol MCP lewat Streamable HTTP di /mcp', 'Satu tool read-only di server RAG (ask.rag.search); server MCP helpdesk pendamping menambah 13 tool read-only untuk tiket, request, problem, dan task', 'Diekspos melalui Cloudflare Tunnel dengan gateway API key per orang (30 request/menit per key); server helpdesk hanya via Tailscale', 'Read-only sejak dirancang: tidak ada tool yang bisa menulis, mengedit, atau menghapus apa pun'],
      },
      results: {
        en: ['Live since 24 November 2026 at ask-rag.firmandhanii.tech/mcp, used by Askrindo colleagues through per-person API keys.', 'Provides document-grounded retrieval through an MCP server; no measured time-saving figures are claimed.'],
        id: ['Live sejak 24 November 2026 di ask-rag.firmandhanii.tech/mcp, dipakai rekan-rekan Askrindo lewat API key per orang.', 'Menyediakan temu-balik berbasis dokumen melalui MCP server; belum ada klaim angka penghematan waktu.'],
      },
    },
  },
  {
    id: 'gemini-chatbot',
    title: 'Gemini Property Assistant',
    tagline: {
      en: 'Floating property-assistant chat, answered by Gemini 2.0 Flash',
      id: 'Chat asisten properti mengambang, dijawab oleh Gemini 2.0 Flash',
    },
    description: {
      en: 'This is a property website with a built-in AI assistant. Visitors browsing homes and apartments can open the floating chat widget and ask questions about property, real estate, and investing — the site\'s Gemini 2.0 Flash backend answers in Indonesian, using the full conversation history so follow-up questions still make sense. The assistant is deliberately scoped: its system instruction tells it to answer only property questions and politely decline anything else. The site itself is a complete property landing page — hero, photo gallery, property types, specification tables, location, unit details, accessibility, a financing simulator, the buying process, agent contact, and investment tips.',
      id: 'Ini website properti dengan asisten AI bawaan. Pengunjung yang sedang melihat-lihat rumah dan apartemen bisa membuka widget chat mengambang dan bertanya soal properti, real estate, dan investasi — backend Gemini 2.0 Flash menjawab dalam bahasa Indonesia, memakai seluruh riwayat percakapan sehingga pertanyaan lanjutan tetap nyambung. Asisten ini sengaja dibatasi: system instruction-nya memerintahkannya menjawab hanya pertanyaan properti dan menolak dengan sopan pertanyaan lain. Situsnya sendiri adalah landing page properti yang lengkap — hero, galeri foto, tipe properti, tabel spesifikasi, lokasi, detail unit, aksesibilitas, simulator pembiayaan, proses pembelian, kontak agen, dan tips investasi.',
    },
    category: 'AI',
    techStack: ['Next.js', 'TypeScript', 'Gemini API', 'Tailwind CSS', 'Radix UI'],
    githubRepo: 'gemini-chatbot-api-batch7',
    caseStudy: {
      problem: {
        en: 'A property landing page can show photos and prices, but a visitor with a specific question — "is this unit good for investment?" — has no one to ask without calling an agent.',
        id: 'Landing page properti bisa menampilkan foto dan harga, tetapi pengunjung dengan pertanyaan spesifik — "apakah unit ini bagus untuk investasi?" — tidak punya siapa-siapa untuk bertanya tanpa menelepon agen.',
      },
      solution: {
        en: 'A floating chat widget on the property site, backed by a Gemini API route: the visitor asks in plain Indonesian, the backend sends the whole conversation history to Gemini 2.0 Flash, and the reply comes back in the same chat — scoped to property topics by a system instruction.',
        id: 'Widget chat mengambang di situs properti, didukung route API Gemini: pengunjung bertanya dalam bahasa Indonesia biasa, backend mengirim seluruh riwayat percakapan ke Gemini 2.0 Flash, dan jawabannya kembali di chat yang sama — dibatasi ke topik properti oleh system instruction.',
      },
      architecture: {
        en: ['Next.js 16 App Router + React 19 + Tailwind CSS v4, with shadcn/Radix UI components', 'POST /api/chat route using @google/generative-ai with model gemini-2.0-flash and a property-only system instruction (Indonesian)', 'Conversation history sent as an array and mapped to Gemini user/model roles; the opening greeting message is filtered out because Gemini requires the first message to be from the user', 'ChatWidget.tsx floating widget on the property landing page'],
        id: ['Next.js 16 App Router + React 19 + Tailwind CSS v4, dengan komponen UI shadcn/Radix', 'Route POST /api/chat memakai @google/generative-ai dengan model gemini-2.0-flash dan system instruction khusus properti (bahasa Indonesia)', 'Riwayat percakapan dikirim sebagai array dan dipetakan ke role user/model Gemini; pesan sapaan awal difilter karena Gemini mensyaratkan pesan pertama dari pengguna', 'ChatWidget.tsx sebagai widget mengambang di landing page properti'],
      },
      results: {
        en: ['Answers property questions in Indonesian from a live Gemini model, with multi-turn conversation history; scoped to property topics by system instruction.'],
        id: ['Menjawab pertanyaan properti dalam bahasa Indonesia dari model Gemini yang live, dengan riwayat percakapan multi-turn; dibatasi ke topik properti oleh system instruction.'],
      },
    },
  },
  {
    id: 'n8n-templates',
    title: 'Freeman Automation Matrix',
    tagline: {
      en: '280+ n8n workflows: AI agents, RAG pipelines, multi-channel integrations',
      id: '280+ workflow n8n: AI agent, pipeline RAG, integrasi multi-channel',
    },
    description: {
      en: 'A curated library of more than 280 ready-to-import n8n workflow templates, kept as a fork of the open-source awesome-n8n-templates collection. Instead of building common automations from scratch — a Gmail triage flow, a Telegram bot, an AI research pipeline — you download a JSON file, import it into n8n, add your own credentials, and activate it. The templates cover Gmail and email, Telegram, WhatsApp, Slack, Discord, Google Sheets and Drive, WordPress, databases, DevOps, Notion, Airtable, and OpenAI/LLM and RAG workflows, with the guide translated into 15 languages including Bahasa Indonesia.',
      id: 'Pustaka terkurasi berisi 280+ template workflow n8n siap impor, disimpan sebagai fork dari koleksi open-source awesome-n8n-templates. Daripada membangun otomasi umum dari nol — alur triase Gmail, bot Telegram, pipeline riset AI — Anda mengunduh file JSON, mengimpornya ke n8n, menambahkan kredensial sendiri, lalu mengaktifkannya. Template-nya mencakup Gmail dan email, Telegram, WhatsApp, Slack, Discord, Google Sheets dan Drive, WordPress, database, DevOps, Notion, Airtable, serta workflow OpenAI/LLM dan RAG, dengan panduan yang diterjemahkan ke 15 bahasa termasuk Bahasa Indonesia.',
    },
    category: 'Tools',
    techStack: ['n8n', 'Telegram', 'Gmail', 'OpenAI', 'Google Sheets'],
    githubRepo: 'awesome-n8n-templates-Freeman',
    caseStudy: {
      problem: {
        en: 'Teams rebuild the same automations from scratch — email parsing, chat alerts, database sync — because good, working n8n examples are scattered across blogs, videos, and forums.',
        id: 'Tim membangun ulang otomasi yang sama dari nol — parsing email, alert chat, sinkronisasi database — karena contoh n8n yang bagus dan sudah jalan tersebar di blog, video, dan forum.',
      },
      solution: {
        en: 'One organised collection: every workflow is a JSON file grouped by the service it automates, with a step-by-step guide for importing it into n8n and wiring up credentials — so a working automation is minutes away instead of a day of trial and error.',
        id: 'Satu koleksi yang tertata: setiap workflow berupa file JSON yang dikelompokkan berdasarkan layanan yang diotomasi, lengkap dengan panduan langkah demi langkah untuk mengimpornya ke n8n dan memasang kredensial — sehingga otomasi yang jalan tinggal hitungan menit, bukan seharian coba-coba.',
      },
      architecture: {
        en: ['JSON workflow files organised by integration category (Gmail, Telegram, OpenAI/RAG, databases, DevOps, and more)', 'Import via n8n Workflows → Import from File, then configure credentials per connected service', 'README guides in 15 languages, including Bahasa Indonesia', 'Upstream collection licensed CC-BY-4.0'],
        id: ['File workflow JSON yang dikelompokkan per kategori integrasi (Gmail, Telegram, OpenAI/RAG, database, DevOps, dan lainnya)', 'Impor lewat n8n Workflows → Import from File, lalu atur kredensial per layanan yang terhubung', 'Panduan README dalam 15 bahasa, termasuk Bahasa Indonesia', 'Koleksi upstream berlisensi CC-BY-4.0'],
      },
      results: {
        en: ['280+ importable JSON workflow templates across 15+ integration categories; the collection is a fork of the upstream open-source project, not workflows authored from scratch.'],
        id: ['280+ template workflow JSON siap impor di 15+ kategori integrasi; koleksi ini adalah fork dari proyek open-source upstream, bukan workflow yang ditulis dari nol.'],
      },
    },
  },
  {
    id: 'freeman-trader',
    title: 'FreemanTrader',
    tagline: {
      en: 'Daily pre-market and after-close research briefs for IDX stocks, gold, and US jobs data',
      id: 'Brief riset pra-pasar dan pasca-penutupan harian untuk saham IDX, emas, dan data tenaga kerja AS',
    },
    description: {
      en: 'FreemanTrader is a personal trading-research workspace, not a live trading bot: it does the homework before the market opens. Every morning a scheduled script pulls the last three months of prices for the Indonesian index (IHSG) and seven blue-chip stocks from Yahoo Finance, computes EMA, RSI, MACD, ATR, and support/resistance levels, and checks a simple risk gate — how many of the seven stocks sit above their 20-day average — then writes a pre-market brief; a matching script produces the after-close summary. The same workspace holds gold-market briefs, US jobs-data (NFP) reaction scripts, and a library of Claude Skills and research prompts for equity analysis, with market data from FMP and FINVIZ Elite.',
      id: 'FreemanTrader adalah workspace riset trading pribadi, bukan bot trading live: ia mengerjakan PR sebelum pasar buka. Setiap pagi, script terjadwal menarik harga tiga bulan terakhir untuk indeks Indonesia (IHSG) dan tujuh saham blue chip dari Yahoo Finance, menghitung EMA, RSI, MACD, ATR, dan level support/resistance, lalu memeriksa risk gate sederhana — berapa dari tujuh saham itu yang berada di atas rata-rata 20 harinya — kemudian menulis brief pra-pasar; script pasangannya membuat ringkasan pasca-penutupan. Workspace yang sama menyimpan brief pasar emas, script reaksi data tenaga kerja AS (NFP), dan pustaka Claude Skills serta prompt riset untuk analisis saham, dengan data pasar dari FMP dan FINVIZ Elite.',
    },
    category: 'Trading',
    techStack: ['Python', 'Pandas', 'NumPy', 'Yahoo Finance', 'FMP API'],
    githubRepo: 'freeman-trader',
    caseStudy: {
      problem: {
        en: 'Without a morning routine, trading decisions are made on the fly from whichever chart happens to be open — no consistent read on the market, no written record of what was expected, and no way to check afterwards whether the read was right.',
        id: 'Tanpa rutinitas pagi, keputusan trading dibuat spontan dari chart mana pun yang sedang terbuka — tanpa pembacaan pasar yang konsisten, tanpa catatan tertulis tentang apa yang diharapkan, dan tanpa cara untuk memeriksa setelahnya apakah pembacaan itu benar.',
      },
      solution: {
        en: 'A daily research routine, automated: scheduled scripts fetch the market, compute the same indicators the same way every day, apply a breadth-based risk gate, and write the result down as a dated brief — pre-market before the open, after-close when trading ends — so each day starts from a written view instead of a gut feeling.',
        id: 'Rutinitas riset harian yang diotomasi: script terjadwal mengambil data pasar, menghitung indikator yang sama dengan cara yang sama setiap hari, menerapkan risk gate berbasis breadth, dan menulis hasilnya sebagai brief bertanggal — pra-pasar sebelum bursa buka, pasca-penutupan saat perdagangan selesai — sehingga setiap hari dimulai dari pandangan tertulis, bukan firasat.',
      },
      architecture: {
        en: ['Scheduled Python scripts (_cron_premarket.py and after-close runners) fetch Yahoo Finance chart data for ^JKSE and 7 blue chips (BBCA, BBRI, BMRI, TLKM, ASII, GOTO, ADRO)', 'Technical analysis in pandas/numpy: EMA 20/50/200, RSI 14, MACD, ATR 14, and support/resistance from 5-day highs and lows', 'Breadth risk gate: the share of the 7 stocks above their EMA20, written into a dated Markdown brief', 'Gold briefs and NFP (US jobs data) scripts, plus a trading-research library of prompts, schemas, and Claude Skills for equity analysis', 'Market data via the FMP API; screening via FINVIZ Elite'],
        id: ['Script Python terjadwal (_cron_premarket.py dan runner pasca-penutupan) mengambil data chart Yahoo Finance untuk ^JKSE dan 7 blue chip (BBCA, BBRI, BMRI, TLKM, ASII, GOTO, ADRO)', 'Analisis teknikal dengan pandas/numpy: EMA 20/50/200, RSI 14, MACD, ATR 14, serta support/resistance dari high/low 5 hari', 'Risk gate berbasis breadth: porsi dari 7 saham yang berada di atas EMA20-nya, ditulis ke brief Markdown bertanggal', 'Brief emas dan script NFP (data tenaga kerja AS), plus pustaka riset trading berisi prompt, skema, dan Claude Skills untuk analisis saham', 'Data pasar via FMP API; screening via FINVIZ Elite'],
      },
      results: {
        en: ['Produces daily pre-market and after-close briefs for IHSG and 7 blue-chip stocks, plus gold and NFP research material.', 'Research workspace only: no live order execution, and no backtest or profit metrics are claimed.'],
        id: ['Menghasilkan brief pra-pasar dan pasca-penutupan harian untuk IHSG dan 7 saham blue chip, plus materi riset emas dan NFP.', 'Hanya workspace riset: tanpa eksekusi order live, dan tidak mengklaim metrik backtest atau profit.'],
      },
    },
  },
  {
    id: 'zarapilson',
    title: 'ZaraPilson Life OS',
    tagline: {
      en: 'Personal dashboard for finance, habits, mood & planning',
      id: 'Dashboard pribadi untuk keuangan, kebiasaan, mood & perencanaan',
    },
    description: {
      en: 'ZaraPilson is a personal "life OS" — one web app for keeping money, habits, health, mood, holidays, and daily tasks in one place instead of across a dozen apps. The dashboard shows finance, habits, mood, health, and holiday planning side by side, with to-dos, a small POS section, settings, and an admin view. Behind it is a real backend: an Express API with JWT login, a SQLite database, scheduled jobs, and a Telegram bot, plus Vertex AI for AI features. The interface is bilingual (Indonesian/English), so it works the same in either language.',
      id: 'ZaraPilson adalah "life OS" pribadi — satu aplikasi web untuk menyimpan keuangan, kebiasaan, kesehatan, mood, liburan, dan tugas harian di satu tempat, bukan di belasan aplikasi. Dashboard menampilkan keuangan, kebiasaan, mood, kesehatan, dan perencanaan liburan berdampingan, lengkap dengan to-do, bagian POS kecil, pengaturan, dan tampilan admin. Di belakangnya ada backend sungguhan: API Express dengan login JWT, database SQLite, job terjadwal, dan bot Telegram, plus Vertex AI untuk fitur AI. Antarmukanya bilingual (Indonesia/Inggris), jadi sama nyamannya dipakai dalam bahasa mana pun.',
    },
    category: 'Web',
    techStack: ['TypeScript', 'React', 'Express', 'SQLite', 'Telegram', 'Vertex AI'],
    githubRepo: 'zarapilson',
    caseStudy: {
      problem: {
        en: 'Money, habits, mood, health, and holiday plans each lived in a different app — or a different notebook — so nobody could see the whole picture of a week, let alone a month, in one place.',
        id: 'Keuangan, kebiasaan, mood, kesehatan, dan rencana liburan masing-masing tinggal di aplikasi yang berbeda — atau di catatan yang berbeda — sehingga tidak ada yang bisa melihat gambaran seminggu, apalagi sebulan, dalam satu tempat.',
      },
      solution: {
        en: 'One household dashboard with a page for each part of life — Dashboard, Finance, Habits, Health, Mood, HolidayPlan, Todo, POS, Settings, and Admin — all served by the same backend and the same login, so finance, habits, and plans finally sit side by side.',
        id: 'Satu dashboard rumah tangga dengan halaman untuk tiap bagian kehidupan — Dashboard, Finance, Habits, Health, Mood, HolidayPlan, Todo, POS, Settings, dan Admin — semuanya dilayani backend dan login yang sama, sehingga keuangan, kebiasaan, dan rencana akhirnya berdampingan.',
      },
      architecture: {
        en: ['React + TypeScript + Vite frontend with pages for Dashboard, Finance, Habits, Health, Mood, HolidayPlan, Todo, POS, Settings, and Admin', 'Express + TypeScript API with JWT authentication (bcrypt passwords) and better-sqlite3 storage', 'Routes for auth, finance, holiday, lifestyle, and POS; scheduled jobs via node-cron', 'Telegram bot (node-telegram-bot-api) for notifications and Google Vertex AI for AI features', 'Bilingual UI (Indonesian/English) via i18n'],
        id: ['Frontend React + TypeScript + Vite dengan halaman Dashboard, Finance, Habits, Health, Mood, HolidayPlan, Todo, POS, Settings, dan Admin', 'API Express + TypeScript dengan autentikasi JWT (password bcrypt) dan penyimpanan better-sqlite3', 'Route untuk auth, finance, holiday, lifestyle, dan POS; job terjadwal via node-cron', 'Bot Telegram (node-telegram-bot-api) untuk notifikasi dan Google Vertex AI untuk fitur AI', 'Antarmuka bilingual (Indonesia/Inggris) via i18n'],
      },
      results: {
        en: ['Full-stack app: authenticated API, SQLite storage, Telegram and AI integrations; covers finance, habits, health, mood, holiday planning, tasks, and POS in one dashboard.'],
        id: ['Aplikasi full-stack: API terautentikasi, penyimpanan SQLite, integrasi Telegram dan AI; mencakup keuangan, kebiasaan, kesehatan, mood, perencanaan liburan, tugas, dan POS dalam satu dashboard.'],
      },
    },
  },
  {
    id: 'yan-property',
    title: 'YanProperty',
    tagline: {
      en: 'Property discovery with advanced filters & geo-data',
      id: 'Pencarian properti dengan filter lanjutan & geo-data',
    },
    description: {
      en: 'YanProperty is a property portal that helps buyers compare homes and apartments without juggling a dozen listing tabs. Visitors browse listings with photos and seller contact, filter by location, price, and property type, read specification tables and unit details, check the location and facilities, and run a built-in financing simulator to see what a purchase would cost each month. The site also walks buyers through the whole journey — accessibility, the buying steps, agent contact, and investment tips — and a floating Gemini chat widget answers property questions in Indonesian. It is live on Vercel.',
      id: 'YanProperty adalah portal properti yang membantu pembeli membandingkan rumah dan apartemen tanpa membuka belasan tab listing. Pengunjung menelusuri listing lengkap dengan foto dan kontak penjual, memfilter berdasarkan lokasi, harga, dan tipe properti, membaca tabel spesifikasi dan detail unit, memeriksa lokasi dan fasilitas, serta menjalankan simulator pembiayaan bawaan untuk melihat berapa cicilan per bulannya. Situs ini juga memandu pembeli sepanjang perjalanan — aksesibilitas, langkah pembelian, kontak agen, dan tips investasi — dan widget chat Gemini mengambang menjawab pertanyaan properti dalam bahasa Indonesia. Situs ini live di Vercel.',
    },
    category: 'Web',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'Vercel'],
    githubRepo: 'YanProperty',
    demoUrl: 'https://yan-property.vercel.app/',
    caseStudy: {
      problem: {
        en: 'Buyers compare listings across many sites, but price, location, unit specs, and monthly affordability never sit in one place — so a "good deal" is hard to judge until far too late in the process.',
        id: 'Pembeli membandingkan listing di banyak situs, tetapi harga, lokasi, spesifikasi unit, dan kemampuan cicilan bulanan tidak pernah berada di satu tempat — sehingga "penawaran bagus" sulit dinilai sampai sudah terlalu jauh dalam proses.',
      },
      solution: {
        en: 'One portal that puts the whole decision together: searchable listings with photos and seller contact, filters for location, price, and type, specification and unit tables, location and facility information, a financing simulator for monthly costs, and a chat assistant for the questions that do not fit in a table.',
        id: 'Satu portal yang menyatukan seluruh keputusan: listing yang bisa dicari lengkap dengan foto dan kontak penjual, filter lokasi, harga, dan tipe, tabel spesifikasi dan unit, informasi lokasi dan fasilitas, simulator pembiayaan untuk biaya bulanan, serta asisten chat untuk pertanyaan yang tidak muat di tabel.',
      },
      architecture: {
        en: ['Next.js 16 App Router + React 19 + Tailwind CSS v4, with shadcn/Radix UI components', 'Listing pages: hero, gallery, property types, specifications, location, unit info, accessibility, financing, buying process, agent contact, facilities, and investment tips', 'Financing simulator runs client-side', 'Floating ChatWidget backed by /api/chat (Gemini 2.0 Flash with a property-only system instruction)', 'Deployed on Vercel with automatic deploys from GitHub'],
        id: ['Next.js 16 App Router + React 19 + Tailwind CSS v4, dengan komponen UI shadcn/Radix', 'Halaman listing: hero, galeri, tipe properti, spesifikasi, lokasi, info unit, aksesibilitas, pembiayaan, proses pembelian, kontak agen, fasilitas, dan tips investasi', 'Simulator pembiayaan berjalan di sisi klien', 'ChatWidget mengambang didukung /api/chat (Gemini 2.0 Flash dengan system instruction khusus properti)', 'Di-deploy di Vercel dengan deploy otomatis dari GitHub'],
      },
      results: {
        en: ['Live at yan-property.vercel.app with listings, filters, a financing simulator, and an AI property assistant.'],
        id: ['Live di yan-property.vercel.app dengan listing, filter, simulator pembiayaan, dan asisten AI properti.'],
      },
    },
  },
  {
    id: 'zafir-finance',
    title: 'Zafir Finance',
    tagline: {
      en: 'Personal finance dashboard with budgets, investments & AI insights',
      id: 'Dashboard keuangan pribadi untuk anggaran, investasi & insight AI',
    },
    description: {
      en: 'Zafir Finance is a personal finance app for people who want their money in one place: wallets and transactions, monthly budgets, investments, and savings goals. Instead of checking a bank app, a spreadsheet, and a notes app, everything is tracked in one dashboard — what came in, what went out, how much of the monthly budget is left, how investments are doing, and how close each savings target is. It also adds three helpers: AI insights on your finances, receipt OCR that reads a photographed receipt into a transaction, and a Telegram bot for quick access on the go.',
      id: 'Zafir Finance adalah aplikasi keuangan pribadi untuk orang yang ingin uangnya berada di satu tempat: dompet dan transaksi, anggaran bulanan, investasi, dan target tabungan. Daripada mengecek aplikasi bank, spreadsheet, dan aplikasi catatan, semuanya dilacak dalam satu dashboard — apa yang masuk, apa yang keluar, berapa sisa anggaran bulanan, bagaimana kabar investasi, dan seberapa dekat tiap target tabungan. Ada juga tiga pembantu: insight AI atas keuangan Anda, OCR struk yang membaca foto struk menjadi transaksi, dan bot Telegram untuk akses cepat saat bepergian.',
    },
    category: 'Web',
    techStack: ['Next.js', 'React', 'Express', 'Prisma', 'SQLite', 'Telegram'],
    caseStudy: {
      problem: {
        en: 'Money is spread across wallets, bank accounts, and notes: what was spent, what is left of the budget, how investments are doing, and how close a savings goal is are four different questions in four different places.',
        id: 'Uang tersebar di dompet, rekening bank, dan catatan: berapa yang sudah dibelanjakan, berapa sisa anggaran, bagaimana kabar investasi, dan seberapa dekat target tabungan adalah empat pertanyaan di empat tempat yang berbeda.',
      },
      solution: {
        en: 'One finance dashboard with a backend API behind it: record transactions per wallet, set monthly budgets, track investments and savings goals (sinking funds), and let AI insights, receipt OCR, and a Telegram bot do the repetitive parts — reading receipts and answering quick questions — instead of manual entry.',
        id: 'Satu dashboard keuangan dengan API backend di belakangnya: catat transaksi per dompet, atur anggaran bulanan, lacak investasi dan target tabungan (sinking fund), dan biarkan insight AI, OCR struk, dan bot Telegram mengerjakan bagian yang berulang — membaca struk dan menjawab pertanyaan cepat — daripada entri manual.',
      },
      architecture: {
        en: ['Next.js frontend with reusable finance dashboard cards for wallets, budgets, investments, and goals', 'Express API and Prisma-backed SQLite data model', 'Separate AI, receipt OCR, and Telegram bot integrations'],
        id: ['Frontend Next.js dengan kartu dashboard keuangan yang dapat digunakan ulang untuk dompet, anggaran, investasi, dan target', 'API Express dan model data SQLite melalui Prisma', 'Integrasi terpisah untuk AI, OCR struk, dan bot Telegram'],
      },
      results: {
        en: ['Tracks wallets, transactions, budgets, investments, and sinking funds in one application'],
        id: ['Mencatat dompet, transaksi, anggaran, investasi, dan sinking fund dalam satu aplikasi'],
      },
    },
  },
  {
    id: 'it-ops-knowledge',
    title: 'IT Ops Knowledge & Topology Map',
    tagline: {
      en: 'Interactive operations knowledge base and application-to-database map',
      id: 'Knowledge base operasional dan peta aplikasi-ke-database interaktif',
    },
    description: {
      en: 'When something breaks in production, the engineer on duty needs three things fast: the SOP, which systems depend on which, and who approved what. The IT Ops Knowledge & Topology Map puts them in one browser workspace. It is a searchable knowledge base of SOPs and technical notes, an interactive map showing how applications connect to databases, a role selector so each team sees its own view, a content approval workflow, and audit analytics showing what changed and when. Everything runs in the browser as a single-page app — no server to install, just open the page.',
      id: 'Saat sesuatu rusak di produksi, engineer yang bertugas butuh tiga hal dengan cepat: SOP-nya, sistem mana yang bergantung pada sistem mana, dan siapa yang menyetujui apa. IT Ops Knowledge & Topology Map menaruh ketiganya dalam satu workspace browser. Ini adalah knowledge base SOP dan catatan teknis yang bisa dicari, peta interaktif yang menunjukkan bagaimana aplikasi terhubung ke database, pemilih peran agar tiap tim melihat tampilannya sendiri, alur persetujuan konten, dan analitik audit yang menunjukkan apa yang berubah dan kapan. Semuanya berjalan di browser sebagai single-page app — tanpa server yang perlu dipasang, cukup buka halamannya.',
    },
    category: 'Tools',
    techStack: ['JavaScript', 'HTML', 'CSS', 'Search', 'Data Visualization'],
    caseStudy: {
      problem: {
        en: 'Operational procedures, system relationships, and maintenance activity are difficult to navigate when split across separate references — during an incident, nobody has time to open five documents to answer one question.',
        id: 'Prosedur operasional, relasi sistem, dan aktivitas pemeliharaan sulit ditelusuri saat tersebar di referensi berbeda — ketika insiden terjadi, tidak ada yang punya waktu membuka lima dokumen untuk menjawab satu pertanyaan.',
      },
      solution: {
        en: 'A single-page operations workspace: search the knowledge base for the SOP, follow the topology map from the failing application to its database, switch roles to see the right view, and check the audit trail — all without leaving the page.',
        id: 'Satu workspace operasional satu halaman: cari SOP di knowledge base, telusuri peta topologi dari aplikasi yang bermasalah ke database-nya, ganti peran untuk melihat tampilan yang tepat, dan periksa jejak audit — semuanya tanpa meninggalkan halaman.',
      },
      architecture: {
        en: ['Vanilla JavaScript application with separate state, search, and knowledge modules', 'Interactive application-to-database topology map with navigation between systems', 'Browser-based workflow and analytics modules: role selector, content approval, and audit views'],
        id: ['Aplikasi JavaScript tanpa framework dengan modul state, pencarian, dan knowledge terpisah', 'Peta topologi aplikasi-ke-database interaktif dengan navigasi antar sistem', 'Modul workflow dan analitik berbasis browser: pemilih peran, persetujuan konten, dan tampilan audit'],
      },
      results: {
        en: ['Combines operational knowledge, topology navigation, content maintenance, and audit views in one interface'],
        id: ['Menggabungkan knowledge operasional, navigasi topologi, pemeliharaan konten, dan tampilan audit dalam satu antarmuka'],
      },
    },
  },
  {
    id: 'rekonsiliasi-kur',
    title: 'KUR Reconciliation & Evidence Review',
    tagline: {
      en: 'Auditable reconciliation workflow for loan records',
      id: 'Alur rekonsiliasi data pinjaman yang dapat diaudit',
    },
    description: {
      en: 'KUR (Kredit Usaha Rakyat) loans come in two product lines — Kupedes and Kupra — and at the end of a period somebody has to prove the two sets of records agree. This Flask app is that proof desk. It imports the source files, compares the records, and sorts them into matches, mismatches, and ambiguous cases a reviewer needs to look at. For every result, the reviewer can open the evidence: the raw values as imported, how they were normalised, and the calculation behind the summary figure — and a dedicated verification view recomputes the totals so the summary can be checked, not just trusted.',
      id: 'Pinjaman KUR (Kredit Usaha Rakyat) hadir dalam dua lini produk — Kupedes dan Kupra — dan di akhir periode seseorang harus membuktikan kedua kumpulan data itu cocok. Aplikasi Flask ini adalah meja pembuktiannya. Ia mengimpor file sumber, membandingkan record, dan memilahnya menjadi kecocokan, selisih, dan kasus ambigu yang perlu dilihat pemeriksa. Untuk setiap hasil, pemeriksa bisa membuka buktinya: nilai mentah sebagaimana diimpor, bagaimana nilai itu dinormalisasi, dan perhitungan di balik angka ringkasan — dan tampilan verifikasi khusus menghitung ulang totalnya, sehingga ringkasan bisa diperiksa, bukan sekadar dipercaya.',
    },
    category: 'Tools',
    techStack: ['Python', 'Flask', 'SQLite', 'pytest'],
    caseStudy: {
      problem: {
        en: 'A reconciliation summary on its own proves nothing: when two loan record sets disagree, reviewers need to see exactly which records differ, why they differ, and how the totals were computed — otherwise the summary is just a number to take on trust.',
        id: 'Ringkasan rekonsiliasi saja tidak membuktikan apa-apa: ketika dua kumpulan data pinjaman berbeda, pemeriksa perlu melihat record mana yang berbeda, mengapa berbeda, dan bagaimana totalnya dihitung — kalau tidak, ringkasan itu hanya angka yang harus dipercaya begitu saja.',
      },
      solution: {
        en: 'A web workflow that imports the source files, classifies every record as matched, mismatched, or ambiguous, and attaches the evidence to each result — raw values, normalisation, and the calculation — plus a verification view that recomputes the summary figures from the underlying records.',
        id: 'Alur web yang mengimpor file sumber, mengklasifikasikan setiap record sebagai cocok, tidak cocok, atau ambigu, dan melampirkan bukti pada tiap hasil — nilai mentah, normalisasi, dan perhitungan — plus tampilan verifikasi yang menghitung ulang angka ringkasan dari record yang mendasarinya.',
      },
      architecture: {
        en: ['Flask web application with a separate reconciliation engine and repository layer', 'SQLite-backed application data; source files imported and stored per record', 'Record-level evidence view: raw values, normalisation, and calculation trace', 'Pytest suite covering application workflows'],
        id: ['Aplikasi web Flask dengan engine rekonsiliasi dan layer repository terpisah', 'Data aplikasi berbasis SQLite; file sumber diimpor dan disimpan per record', 'Tampilan bukti per record: nilai mentah, normalisasi, dan jejak perhitungan', 'Rangkaian pengujian pytest untuk alur aplikasi'],
      },
      results: {
        en: ['Provides record-level reconciliation evidence and a dedicated summary verification view'],
        id: ['Menyediakan bukti rekonsiliasi per record dan halaman khusus untuk verifikasi ringkasan'],
      },
    },
  },
  {
    id: 'personal-dashboard',
    title: 'Personal Dashboard',
    tagline: {
      en: 'Offline-first personal workspace with focus and task tools',
      id: 'Workspace pribadi offline dengan alat fokus dan pengelola tugas',
    },
    description: {
      en: 'A personal start page for the browser: instead of opening a new tab and wondering what to do first, this dashboard greets you by name, shows the live clock, and puts the day\'s tools in one place. A 25-minute focus timer for Pomodoro-style work sessions, a sortable to-do list, and quick links to the sites you open most — all saved in the browser\'s localStorage, so your name, theme, tasks, and links are still there tomorrow. Because everything is a single self-contained page with no backend, it keeps working offline after the first load.',
      id: 'Halaman awal pribadi untuk browser: daripada membuka tab baru dan bingung harus apa dulu, dashboard ini menyapa Anda dengan nama, menampilkan jam yang berjalan, dan menaruh alat-alat harian di satu tempat. Timer fokus 25 menit untuk sesi kerja gaya Pomodoro, daftar tugas yang bisa diurutkan, dan tautan cepat ke situs yang paling sering dibuka — semuanya disimpan di localStorage browser, sehingga nama, tema, tugas, dan tautan Anda masih ada besok. Karena semuanya satu halaman mandiri tanpa backend, dashboard ini tetap berfungsi offline setelah pemuatan pertama.',
    },
    category: 'Web',
    techStack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    caseStudy: {
      problem: {
        en: 'Everyday focus tools and personal shortcuts are scattered across separate apps and browser tabs — a timer here, a to-do list there, bookmarks somewhere else — so starting work means reassembling the workspace every morning.',
        id: 'Alat fokus harian dan pintasan pribadi tersebar di aplikasi serta tab browser yang berbeda — timer di sini, daftar tugas di sana, bookmark di tempat lain — sehingga memulai kerja berarti merakit ulang workspace setiap pagi.',
      },
      solution: {
        en: 'A single self-contained page that is the workspace: live clock and greeting, a 25-minute focus timer, a sortable to-do list, and customisable quick links — with everything saved in the browser, so it opens exactly as you left it, online or off.',
        id: 'Satu halaman mandiri yang menjadi workspace itu sendiri: jam dan sapaan langsung, timer fokus 25 menit, daftar tugas yang dapat diurutkan, dan tautan cepat yang bisa dikustomisasi — dengan semuanya tersimpan di browser, sehingga terbuka persis seperti terakhir Anda tinggalkan, online maupun offline.',
      },
      architecture: {
        en: ['Self-contained HTML, CSS, and JavaScript page', 'Browser localStorage for name, theme, tasks, and links', 'No backend; core dashboard runs offline after initial load'],
        id: ['Halaman mandiri berbasis HTML, CSS, dan JavaScript', 'localStorage browser untuk nama, tema, tugas, dan tautan', 'Tanpa backend; fitur utama berjalan offline setelah pemuatan awal'],
      },
      results: {
        en: ['Combines clock, 25-minute focus timer, sortable tasks, and saved quick links in one page'],
        id: ['Menggabungkan jam, timer fokus 25 menit, tugas yang dapat diurutkan, dan tautan tersimpan dalam satu halaman'],
      },
    },
  },
]
