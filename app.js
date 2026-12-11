/**
 * ============================================================================
 * FRONTEND SPA - KEUANGAN MUSHOLLA SMP NEGERI 2 TUMPANG
 * ============================================================================
 */

const GAS_URL = 'https://script.google.com/macros/s/AKfycbzrtqtvCyqSQWQOwzJVqZx51ZNVXgAlkg-27b8daxuhnWgGLWBUHx0eeXotOsEhAnQL3Q/exec';
const PUBLIC_BASE_URL = 'https://pingkipratiwi25-espero.github.io/keuangan-musholla/#/transparansi';
const DEFAULT_LOGO = 'logo-annur.webp';

const THEMES = {
  emerald: {
    id: 'emerald',
    name: 'Musholla Amanah',
    desc: 'Hijau zamrud klasik & terang',
    swatches: ['#006948', '#059669', '#F8FAFC'],
    dark: false,
    primaryHex: '#006948',
    primaryRgb: [0, 105, 72],
    vars: {
      '--c-primary': '0 105 72',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '209 250 229',
      '--c-on-primary-container': '0 56 37',
      '--c-brand': '5 150 105',
      '--c-bright': '16 185 129',
      '--c-secondary': '62 103 83',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '224 242 254',
      '--c-on-secondary-container': '12 74 110',
      '--c-tertiary': '15 118 110',
      '--c-tertiary-container': '204 251 241',
      '--c-on-tertiary-container': '19 78 74',
      '--c-surface': '248 250 252',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '241 245 249',
      '--c-surface-container': '233 238 245',
      '--c-surface-container-high': '226 232 240',
      '--c-surface-container-highest': '203 213 225',
      '--c-on-surface': '15 23 42',
      '--c-on-surface-variant': '71 85 105',
      '--c-outline': '100 116 139',
      '--c-outline-variant': '226 232 240'
    }
  },
  pollux: {
    id: 'pollux',
    name: 'Pollux UI',
    desc: 'Ungu cerah, biru & hijau segar',
    swatches: ['#844FC1', '#3B86D1', '#21BF06'],
    dark: false,
    primaryHex: '#844FC1',
    primaryRgb: [132, 79, 193],
    vars: {
      '--c-primary': '132 79 193',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '243 232 255',
      '--c-on-primary-container': '76 29 149',
      '--c-brand': '109 62 171',
      '--c-bright': '59 134 209',
      '--c-secondary': '59 134 209',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '224 242 254',
      '--c-on-secondary-container': '12 74 110',
      '--c-tertiary': '33 191 6',
      '--c-tertiary-container': '220 252 231',
      '--c-on-tertiary-container': '20 83 45',
      '--c-surface': '248 249 250',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '241 243 247',
      '--c-surface-container': '232 235 242',
      '--c-surface-container-high': '222 226 230',
      '--c-surface-container-highest': '206 212 218',
      '--c-on-surface': '28 31 46',
      '--c-on-surface-variant': '108 114 147',
      '--c-outline': '108 114 147',
      '--c-outline-variant': '226 229 236'
    }
  },
  stellar: {
    id: 'stellar',
    name: 'Stellar Contrast',
    desc: 'Gelap elegan & aksen hijau cerah',
    swatches: ['#181824', '#38CE3C', '#FF4D6B'],
    dark: false,
    primaryHex: '#181824',
    primaryRgb: [24, 24, 36],
    vars: {
      '--c-primary': '24 24 36',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '226 232 240',
      '--c-on-primary-container': '24 24 36',
      '--c-brand': '40 167 69',
      '--c-bright': '56 206 60',
      '--c-secondary': '56 206 60',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '220 252 231',
      '--c-on-secondary-container': '20 83 45',
      '--c-tertiary': '142 50 233',
      '--c-tertiary-container': '243 232 255',
      '--c-on-tertiary-container': '88 28 135',
      '--c-surface': '244 245 247',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '238 240 244',
      '--c-surface-container': '229 231 235',
      '--c-surface-container-high': '218 222 228',
      '--c-surface-container-highest': '203 213 225',
      '--c-on-surface': '24 24 36',
      '--c-on-surface-variant': '92 98 116',
      '--c-outline': '113 118 136',
      '--c-outline-variant': '224 227 234'
    }
  },
  skydash: {
    id: 'skydash',
    name: 'Skydash Blue',
    desc: 'Gradasi biru minimalis & bersih',
    swatches: ['#4B49AC', '#7DA0FA', '#F5F7FF'],
    dark: false,
    primaryHex: '#4B49AC',
    primaryRgb: [75, 73, 172],
    vars: {
      '--c-primary': '75 73 172',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '224 231 255',
      '--c-on-primary-container': '49 46 129',
      '--c-brand': '99 102 241',
      '--c-bright': '125 160 250',
      '--c-secondary': '121 120 233',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '238 242 255',
      '--c-on-secondary-container': '55 48 163',
      '--c-tertiary': '243 121 126',
      '--c-tertiary-container': '255 228 230',
      '--c-on-tertiary-container': '159 18 57',
      '--c-surface': '245 247 255',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '238 242 252',
      '--c-surface-container': '226 232 248',
      '--c-surface-container-high': '216 223 242',
      '--c-surface-container-highest': '199 210 234',
      '--c-on-surface': '31 41 55',
      '--c-on-surface-variant': '75 85 99',
      '--c-outline': '107 114 128',
      '--c-outline-variant': '220 226 242'
    }
  },
  azia: {
    id: 'azia',
    name: 'Azia Aquamarine',
    desc: 'Aquamarine segar & aksen biru',
    swatches: ['#008B8B', '#5B47FB', '#F10075'],
    dark: false,
    primaryHex: '#008B8B',
    primaryRgb: [0, 139, 139],
    vars: {
      '--c-primary': '0 139 139',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '204 251 241',
      '--c-on-primary-container': '17 94 89',
      '--c-brand': '0 168 168',
      '--c-bright': '91 71 251',
      '--c-secondary': '91 71 251',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '237 233 254',
      '--c-on-secondary-container': '76 29 149',
      '--c-tertiary': '241 0 117',
      '--c-tertiary-container': '252 231 243',
      '--c-on-tertiary-container': '157 23 77',
      '--c-surface': '248 250 252',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '240 247 247',
      '--c-surface-container': '228 240 240',
      '--c-surface-container-high': '216 230 232',
      '--c-surface-container-highest': '196 214 218',
      '--c-on-surface': '28 39 60',
      '--c-on-surface-variant': '89 104 130',
      '--c-outline': '121 135 161',
      '--c-outline-variant': '221 230 236'
    }
  },
  purple: {
    id: 'purple',
    name: 'Purple Trio',
    desc: 'Ungu lilac, pirus & biru lembut',
    swatches: ['#9A55FF', '#1BCFB4', '#4BCBEB'],
    dark: false,
    primaryHex: '#9A55FF',
    primaryRgb: [154, 85, 255],
    vars: {
      '--c-primary': '140 68 245',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '243 232 255',
      '--c-on-primary-container': '88 28 135',
      '--c-brand': '154 85 255',
      '--c-bright': '27 207 180',
      '--c-secondary': '27 207 180',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '204 251 241',
      '--c-on-secondary-container': '19 78 74',
      '--c-tertiary': '75 203 235',
      '--c-tertiary-container': '224 242 254',
      '--c-on-tertiary-container': '12 74 110',
      '--c-surface': '242 237 243',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '247 243 249',
      '--c-surface-container': '236 229 240',
      '--c-surface-container-high': '226 218 232',
      '--c-surface-container-highest': '212 201 220',
      '--c-on-surface': '52 58 64',
      '--c-on-surface-variant': '108 117 125',
      '--c-outline': '134 142 150',
      '--c-outline-variant': '228 220 234'
    }
  },
  staradmin: {
    id: 'staradmin',
    name: 'Star Admin Warm',
    desc: 'Cokelat hangat & abu-abu Athens',
    swatches: ['#6E4E37', '#A47148', '#F4F5F7'],
    dark: false,
    primaryHex: '#6E4E37',
    primaryRgb: [110, 78, 55],
    vars: {
      '--c-primary': '110 78 55',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '245 235 224',
      '--c-on-primary-container': '74 49 32',
      '--c-brand': '140 98 67',
      '--c-bright': '164 113 72',
      '--c-secondary': '141 110 99',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '239 235 233',
      '--c-on-secondary-container': '78 52 46',
      '--c-tertiary': '59 130 246',
      '--c-tertiary-container': '219 234 254',
      '--c-on-tertiary-container': '30 64 175',
      '--c-surface': '244 245 247',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '236 238 242',
      '--c-surface-container': '226 229 235',
      '--c-surface-container-high': '214 218 226',
      '--c-surface-container-highest': '196 202 212',
      '--c-on-surface': '31 35 40',
      '--c-on-surface-variant': '87 96 106',
      '--c-outline': '110 119 129',
      '--c-outline-variant': '222 225 230'
    }
  },
  justdo: {
    id: 'justdo',
    name: 'JustDo Dodger Blue',
    desc: 'Biru Dodger modern & profesional',
    swatches: ['#1E90FF', '#0B63CE', '#F4F7FC'],
    dark: false,
    primaryHex: '#1E90FF',
    primaryRgb: [30, 144, 255],
    vars: {
      '--c-primary': '24 119 242',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '219 234 254',
      '--c-on-primary-container': '30 58 138',
      '--c-brand': '30 144 255',
      '--c-bright': '56 189 248',
      '--c-secondary': '14 116 144',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '224 242 254',
      '--c-on-secondary-container': '12 74 110',
      '--c-tertiary': '16 185 129',
      '--c-tertiary-container': '209 250 229',
      '--c-on-tertiary-container': '6 95 70',
      '--c-surface': '244 247 252',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '235 241 250',
      '--c-surface-container': '224 232 246',
      '--c-surface-container-high': '210 222 240',
      '--c-surface-container-highest': '191 207 230',
      '--c-on-surface': '15 23 42',
      '--c-on-surface-variant': '71 85 105',
      '--c-outline': '100 116 139',
      '--c-outline-variant': '218 227 240'
    }
  },
  plusadmin: {
    id: 'plusadmin',
    name: 'Plus Admin Green',
    desc: 'Hijau Karibia & biru dinamis',
    swatches: ['#00A86B', '#3F50F6', '#F8F9FA'],
    dark: false,
    primaryHex: '#00A86B',
    primaryRgb: [0, 168, 107],
    vars: {
      '--c-primary': '0 168 107',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '209 250 229',
      '--c-on-primary-container': '6 78 59',
      '--c-brand': '0 210 132',
      '--c-bright': '63 80 246',
      '--c-secondary': '63 80 246',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '224 231 255',
      '--c-on-secondary-container': '49 46 129',
      '--c-tertiary': '255 77 109',
      '--c-tertiary-container': '255 228 230',
      '--c-on-tertiary-container': '159 18 57',
      '--c-surface': '248 249 250',
      '--c-surface-card': '255 255 255',
      '--c-surface-low': '239 242 246',
      '--c-surface-container': '229 233 238',
      '--c-surface-container-high': '218 224 230',
      '--c-surface-container-highest': '200 208 216',
      '--c-on-surface': '23 23 30',
      '--c-on-surface-variant': '82 90 104',
      '--c-outline': '113 122 138',
      '--c-outline-variant': '226 230 236'
    }
  },
  corona: {
    id: 'corona',
    name: 'Corona Dark',
    desc: 'Mode gelap elegan & hijau Malachite',
    swatches: ['#191C24', '#00D25B', '#FFAB00'],
    dark: true,
    primaryHex: '#00D25B',
    primaryRgb: [0, 168, 72],
    vars: {
      '--c-primary': '0 185 80',
      '--c-on-primary': '255 255 255',
      '--c-primary-container': '20 65 44',
      '--c-on-primary-container': '134 239 172',
      '--c-brand': '0 210 91',
      '--c-bright': '255 171 0',
      '--c-secondary': '0 144 231',
      '--c-on-secondary': '255 255 255',
      '--c-secondary-container': '23 48 74',
      '--c-on-secondary-container': '147 197 253',
      '--c-tertiary': '255 171 0',
      '--c-tertiary-container': '59 38 84',
      '--c-on-tertiary-container': '233 213 255',
      '--c-success': '52 211 153',
      '--c-success-container': '16 64 48',
      '--c-on-success-container': '167 243 208',
      '--c-warning': '251 191 36',
      '--c-warning-container': '69 48 16',
      '--c-on-warning-container': '253 230 138',
      '--c-error': '252 100 108',
      '--c-error-container': '76 24 30',
      '--c-on-error-container': '254 202 202',
      '--c-surface': '15 16 21',
      '--c-surface-card': '25 28 36',
      '--c-surface-low': '33 37 48',
      '--c-surface-container': '42 47 61',
      '--c-surface-container-high': '52 58 74',
      '--c-surface-container-highest': '66 74 94',
      '--c-on-surface': '241 245 249',
      '--c-on-surface-variant': '156 163 175',
      '--c-outline': '107 114 128',
      '--c-outline-variant': '44 49 64'
    }
  }
};

function getActiveTheme() {
  return THEMES[STATE.settings.theme] || THEMES.emerald;
}

function applyTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.emerald;
  const root = document.documentElement;
  const defaults = THEMES.emerald.vars;
  Object.keys(defaults).forEach(k => root.style.setProperty(k, defaults[k]));
  root.style.setProperty('--c-success', '4 120 87');
  root.style.setProperty('--c-success-container', '209 250 229');
  root.style.setProperty('--c-on-success-container', '6 95 70');
  root.style.setProperty('--c-warning', '180 83 9');
  root.style.setProperty('--c-warning-container', '254 243 199');
  root.style.setProperty('--c-on-warning-container', '146 64 14');
  root.style.setProperty('--c-error', '186 26 26');
  root.style.setProperty('--c-error-container', '254 226 226');
  root.style.setProperty('--c-on-error-container', '153 27 27');
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  root.classList.toggle('theme-dark', Boolean(theme.dark));
  localStorage.setItem('musholla_theme', theme.id);
}

function selectTheme(themeId) {
  if (!THEMES[themeId]) return;
  STATE.settings.theme = themeId;
  applyTheme(themeId);
  render();
  showToast(`Tema "${THEMES[themeId].name}" diterapkan. Klik Simpan Pengaturan untuk menyimpan ke Spreadsheet.`);
}


function getLocalToday() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLocalMonth() {
  return getLocalToday().slice(0, 7);
}

const KAS_DATA = {
  pemasukan: {
    'Operasional Rutin': ["Infaq Jum'at/Kelas", "Infaq Guru (Jum'at Legi)", 'Lain-lain'],
    'Sosial': ['Infaq Anak Yatim/Piatu/Dhuafa', 'Lain-lain'],
    'Pembangunan': ['Donasi & Wakaf', 'Lain-lain']
  },
  pengeluaran: {
    'Perawatan': ['Perlengkapan Ibadah', 'Petugas Kebersihan', 'Alat Kebersihan', 'Perawatan Umum', 'Lain-lain'],
    'Sosial': ['Santunan', 'Kegiatan Keagamaan', 'Lain-lain'],
    'Pembangunan': ['Pembangunan Gedung Mushola', 'Rehab Gedung Mushola', 'Lain-lain']
  }
};

function createEmptyTxDraft() {
  return {
    editingId: null,
    existingBuktiNama: '',
    existingBuktiUrl: '',
    jenis: 'pengeluaran',
    tanggal: getLocalToday(),
    nominal: '',
    akun_kas: 'Perawatan',
    kategori: 'Perlengkapan Ibadah',
    keterangan: '',
    fileBase64: '',
    fileName: '',
    fileMime: '',
    fileMeta: '',
    previewDataUrl: ''
  };
}

const STATE = {
  token: localStorage.getItem('musholla_token') || '',
  user: JSON.parse(localStorage.getItem('musholla_user') || 'null'),
  settings: {
    nama_mushola: 'Musholla An-Nur',
    nama_sekolah: 'SMP Negeri 2 Tumpang',
    email_sekolah: 'espero_tumpang@yaho.co.id',
    alamat_sekolah: 'Jl. Pulungdowo RT. 7 RW. 1 Desa Pulungdowo Kecamatan Tumpang Kabupaten Malang',
    nama_kepsek: 'Kepala SMP Negeri 2 Tumpang',
    nama_bendahara: 'Bendahara Musholla',
    logo_url: DEFAULT_LOGO,
    qr_scan_count: '0',
    theme: localStorage.getItem('musholla_theme') || 'emerald'
  },
  summary: {
    totalPemasukan: 0,
    totalPengeluaran: 0,
    totalSaldo: 0,
    totalMasukBlnIni: 0,
    totalKeluarBlnIni: 0,
    pendingCount: 0,
    funds: {
      'Operasional Rutin': { saldo: 0, totalMasuk: 0, totalKeluar: 0, masukBlnIni: 0, keluarBlnIni: 0 },
      'Perawatan': { saldo: 0, totalMasuk: 0, totalKeluar: 0, masukBlnIni: 0, keluarBlnIni: 0 },
      'Sosial': { saldo: 0, totalMasuk: 0, totalKeluar: 0, masukBlnIni: 0, keluarBlnIni: 0 },
      'Pembangunan': { saldo: 0, totalMasuk: 0, totalKeluar: 0, masukBlnIni: 0, keluarBlnIni: 0 }
    }
  },
  transactions: [],
  users: [],
  loading: false,
  selectedReceiptId: null,
  receiptZoom: 1,
  chartFilter: 'all',
  ledgerPage: 1,
  ledgerPerPage: 10,
  ledgerFilters: {
    q: '',
    month: '',
    fund: 'all',
    type: 'all',
    status: 'all'
  },
  publicRecapMode: 'bulanan',
  publicMonth: getLocalMonth(),
  publicChartScope: 'akumulasi',
  userRoleFilter: 'all',
  uploadDraft: createEmptyTxDraft()
};

function getLogoSrc() {
  return STATE.settings.logo_url || DEFAULT_LOGO;
}

/* ============================================================================
 * API CLIENT (CORS-FREE GOOGLE APPS SCRIPT)
 * ========================================================================== */

async function apiGet(action, params = {}) {
  const url = new URL(GAS_URL);
  url.searchParams.set('action', action);
  url.searchParams.set('_t', String(Date.now()));
  if (STATE.token) url.searchParams.set('token', STATE.token);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow', cache: 'no-store' });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Terjadi kesalahan server.');
  return data.data !== undefined ? data.data : data;
}

async function apiPost(action, body = {}) {
  const payload = Object.assign({ action, token: STATE.token }, body);
  const res = await fetch(GAS_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Permintaan gagal diproses.');
  return data;
}

/* ============================================================================
 * FORMATTERS & HELPERS
 * ========================================================================== */

function formatRupiah(num, withSign = false) {
  const n = Number(num) || 0;
  const abs = Math.abs(n).toLocaleString('id-ID');
  if (withSign) return (n >= 0 ? '+Rp ' : '-Rp ') + abs;
  return (n < 0 ? '-Rp ' : 'Rp ') + abs;
}

function formatTanggalId(isoDate) {
  if (!isoDate) return '-';
  const parts = String(isoDate).slice(0, 10).split('-');
  if (parts.length !== 3) return isoDate;
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const m = parseInt(parts[1], 10) - 1;
  return `${parts[2]} ${bulan[m] || parts[1]} ${parts[0]}`;
}

function formatMonthLabel(ym) {
  if (!ym) return 'Semua Periode';
  const [y, m] = ym.split('-');
  const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${bulan[parseInt(m, 10) - 1] || m} ${y}`;
}

function calculateTotalsFromList(list) {
  let totalPemasukan = 0;
  let totalPengeluaran = 0;
  list.forEach(tx => {
    const amt = Number(tx.nominal) || 0;
    if (String(tx.jenis).toLowerCase() === 'pemasukan') totalPemasukan += amt;
    else totalPengeluaran += amt;
  });
  return {
    totalPemasukan,
    totalPengeluaran,
    totalSaldo: totalPemasukan - totalPengeluaran
  };
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getInitials(name) {
  return String(name || 'US')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const colors = type === 'error'
    ? 'bg-light-error-container text-light-on-error-container border-light-error/30'
    : 'bg-success-container text-on-success-container border-emerald-brand/30';
  el.className = `pointer-events-auto px-4 py-3 rounded-md border shadow-md font-label text-label-md flex items-center gap-2 transition-all duration-surface-enter ${colors}`;
  el.innerHTML = `<span class="material-symbols-outlined text-[18px]">${type === 'error' ? 'error' : 'check_circle'}</span><span>${esc(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 200);
  }, 3500);
}

function renderTotalsStrip({ totalPemasukan, totalPengeluaran, totalSaldo, subIn = '', subOut = '', subSaldo = '' }) {
  return `
    <section aria-label="Ringkasan Total Saldo, Pemasukan, dan Pengeluaran" class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <article class="bg-light-primary text-light-on-primary rounded-md p-gutter-md lg:p-gutter-lg flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col gap-1 min-w-0">
          <span class="font-label text-label-md text-light-on-primary/80">Total Saldo</span>
          <span class="font-headline text-headline-md lg:text-headline-lg text-light-on-primary tabular-nums">${formatRupiah(totalSaldo)}</span>
          ${subSaldo ? `<span class="font-body text-body-sm text-light-on-primary/80">${esc(subSaldo)}</span>` : ''}
        </div>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded bg-white/15 text-light-on-primary shrink-0">
          <span class="material-symbols-outlined text-[20px]">account_balance</span>
        </span>
      </article>

      <article class="bg-success-container/60 border border-success/25 rounded-md p-gutter-md lg:p-gutter-lg flex items-center justify-between gap-gutter-sm transition-colors">
        <div class="flex flex-col gap-1 min-w-0">
          <span class="font-label text-label-md text-on-success-container">Total Pemasukan</span>
          <span class="font-headline text-headline-md lg:text-headline-lg text-success tabular-nums">+${formatRupiah(totalPemasukan)}</span>
          ${subIn ? `<span class="font-body text-body-sm text-light-on-surface-variant">${esc(subIn)}</span>` : ''}
        </div>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded bg-success-container text-on-success-container border border-success/20 shrink-0">
          <span class="material-symbols-outlined text-[20px]">trending_up</span>
        </span>
      </article>

      <article class="bg-light-error-container/60 border border-light-error/25 rounded-md p-gutter-md lg:p-gutter-lg flex items-center justify-between gap-gutter-sm transition-colors">
        <div class="flex flex-col gap-1 min-w-0">
          <span class="font-label text-label-md text-light-on-error-container">Total Pengeluaran</span>
          <span class="font-headline text-headline-md lg:text-headline-lg text-light-error tabular-nums">-${formatRupiah(totalPengeluaran)}</span>
          ${subOut ? `<span class="font-body text-body-sm text-light-on-surface-variant">${esc(subOut)}</span>` : ''}
        </div>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded bg-light-error-container text-light-on-error-container border border-light-error/20 shrink-0">
          <span class="material-symbols-outlined text-[20px]">trending_down</span>
        </span>
      </article>
    </section>
  `;
}

function renderBrandLogoImg(sizeClass = 'w-10 h-10') {
  return `
    <div class="${sizeClass} rounded-md bg-white border border-light-outline-variant flex items-center justify-center shrink-0 overflow-hidden">
      <img src="${esc(getLogoSrc())}" alt="Logo ${esc(STATE.settings.nama_mushola)}" class="w-full h-full object-contain p-0.5" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block';">
      <span class="material-symbols-outlined text-[22px] text-light-primary" style="display:none;">mosque</span>
    </div>`;
}

/* ============================================================================
 * ROUTER & DATA LOADING
 * ========================================================================== */

function getRoute() {
  const hash = window.location.hash.replace('#', '') || '';
  if (hash.startsWith('/transparansi')) return 'transparansi';
  if (!STATE.token || !STATE.user) return 'login';
  if (hash.startsWith('/buku-kas')) return 'buku-kas';
  if (hash.startsWith('/catat-transaksi')) return 'catat-transaksi';
  if (hash.startsWith('/pengguna')) return 'pengguna';
  if (hash.startsWith('/pengaturan')) return 'pengaturan';
  return 'dashboard';
}

function navigate(route) {
  const target = '#/' + route;
  if (window.location.hash === target) {
    loadRouteData();
  } else {
    window.location.hash = target;
  }
}

window.addEventListener('hashchange', () => {
  loadRouteData();
});

async function loadRouteData() {
  const route = getRoute();
  render();

  if (route === 'login') return;

  STATE.loading = true;
  render();
  try {
    if (route === 'transparansi') {
      const data = await apiGet('getPublicTransparency', { scan: '1' });
      STATE.summary = data.summary || STATE.summary;
      STATE.transactions = data.transactions || [];
      STATE.settings = Object.assign(STATE.settings, data.settings || {});
      applyTheme(STATE.settings.theme);
    } else {
      const data = await apiGet('getDashboard');
      STATE.summary = data.summary || STATE.summary;
      STATE.transactions = data.transactions || [];
      STATE.settings = Object.assign(STATE.settings, data.settings || {});
      applyTheme(STATE.settings.theme);
      if (data.user) {
        STATE.user = data.user;
        localStorage.setItem('musholla_user', JSON.stringify(data.user));
      }
      if (route === 'pengguna' && STATE.user?.role === 'admin') {
        STATE.users = await apiGet('listUsers');
      }
    }
  } catch (err) {
    showToast(err.message, 'error');
    if (err.message.toLowerCase().includes('sesi') && route !== 'transparansi') {
      logout(true);
      return;
    }
  } finally {
    STATE.loading = false;
    render();
    if (route === 'dashboard') {
      setTimeout(renderDashboardQr, 50);
    }
  }
}

/* ============================================================================
 * LAYOUT SHELL (DESKTOP SIDEBAR + MOBILE NAV)
 * ========================================================================== */

function renderAppFooter() {
  return `
    <footer class="mt-auto pt-gutter-lg pb-gutter-sm text-center border-t border-light-outline-variant/60">
      <p class="font-body text-body-sm text-light-on-surface-variant">
        &copy; 2026 opit_espero. Hak Cipta Dilindungi Undang-undang.
      </p>
    </footer>`;
}

function renderShell(activeRoute, contentHtml) {
  const isAdmin = STATE.user?.role === 'admin';
  const navItems = [
    { id: 'dashboard', label: 'Ringkasan Kas', icon: 'dashboard' },
    { id: 'buku-kas', label: 'Buku Kas & Kwitansi', icon: 'receipt_long' },
    { id: 'transparansi', label: 'Situs Publik', icon: 'public' }
  ];
  if (isAdmin) {
    navItems.push({ id: 'pengguna', label: 'Pengguna', icon: 'group' });
    navItems.push({ id: 'pengaturan', label: 'Pengaturan', icon: 'settings' });
  }

  return `
  <div class="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-light-surface via-light-primary-container/20 to-light-surface-container-low pb-20 lg:pb-0">
    <!-- Desktop Sidebar -->
    <aside class="hidden lg:flex w-64 shrink-0 bg-light-surface-container-lowest border-r border-light-outline-variant min-h-screen sticky top-0 h-screen flex-col justify-between p-gutter-lg">
      <div class="flex flex-col gap-gutter-xl">
        <div class="flex items-center gap-gutter-sm">
          ${renderBrandLogoImg('w-10 h-10')}
          <div class="flex flex-col min-w-0">
            <span class="font-headline text-title-md text-light-on-surface leading-tight truncate">${esc(STATE.settings.nama_mushola)}</span>
            <span class="font-body text-body-sm text-light-on-surface-variant truncate">${esc(STATE.settings.nama_sekolah)}</span>
          </div>
        </div>

        <nav aria-label="Navigasi utama" class="flex flex-col gap-gutter-xs">
          ${navItems.map(item => {
            const active = activeRoute === item.id;
            return `
              <a href="#/${item.id}" class="flex items-center gap-gutter-sm px-3 py-2.5 rounded transition-colors duration-state-change ${active
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'}">
                <span class="material-symbols-outlined text-[20px]" ${active ? 'style="font-variation-settings:\'FILL\' 1;"' : ''}>${item.icon}</span>
                <span class="font-label text-label-lg">${item.label}</span>
              </a>
            `;
          }).join('')}
        </nav>
      </div>

      <div class="flex flex-col gap-gutter-md">
        <div class="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-sm">
          <span class="material-symbols-outlined text-[18px] text-emerald-brand shrink-0 mt-0.5">shield_lock</span>
          <p class="font-body text-body-sm text-light-on-surface-variant">
            Rekening kas mushola terpisah penuh dari Dana BOS Sekolah.
          </p>
        </div>

        <div class="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
          <div class="flex items-center gap-gutter-sm min-w-0">
            <div class="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-label text-label-md shrink-0">
              ${esc(getInitials(STATE.user?.nama))}
            </div>
            <div class="flex flex-col min-w-0">
              <span class="font-label text-label-md text-light-on-surface truncate">${esc(STATE.user?.nama)}</span>
              <span class="font-body text-body-sm text-light-on-surface-variant truncate">${isAdmin ? 'Administrator' : 'User'}</span>
            </div>
          </div>
          <button type="button" onclick="logout()" title="Keluar" class="w-8 h-8 rounded hover:bg-light-error-container text-light-on-surface-variant hover:text-light-error inline-flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </aside>

    <!-- Mobile Sticky Top Bar -->
    <header class="lg:hidden sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
      <div class="flex items-center gap-gutter-sm min-w-0">
        ${renderBrandLogoImg('w-9 h-9')}
        <div class="flex flex-col min-w-0">
          <span class="font-headline text-title-md text-light-on-surface truncate">${esc(STATE.settings.nama_mushola)}</span>
          <span class="font-body text-body-sm text-light-on-surface-variant truncate">${esc(STATE.settings.nama_sekolah)} • Non-BOS</span>
        </div>
      </div>
      <div class="flex items-center gap-gutter-xs shrink-0">
        <button type="button" onclick="openQrModal()" aria-label="Bagikan QR Laporan" class="w-9 h-9 rounded bg-light-surface-container-low text-emerald-brand border border-light-outline-variant inline-flex items-center justify-center">
          <span class="material-symbols-outlined text-[20px]">qr_code_2</span>
        </button>
        <button type="button" onclick="logout()" aria-label="Keluar" class="w-9 h-9 rounded bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant inline-flex items-center justify-center">
          <span class="material-symbols-outlined text-[20px]">logout</span>
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 p-gutter-md lg:p-gutter-xl">
      <div class="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
        ${STATE.loading ? renderLoadingBar() : ''}
        ${contentHtml}
        ${renderAppFooter()}
      </div>
    </main>

    <!-- Mobile Bottom Navigation -->
    <nav aria-label="Navigasi bawah" class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-md py-2 flex items-center justify-between gap-gutter-xs">
      <a href="#/dashboard" class="flex flex-col items-center gap-0.5 px-2 py-1 ${activeRoute === 'dashboard' ? 'text-light-primary' : 'text-light-on-surface-variant'}">
        <span class="material-symbols-outlined text-[22px]">dashboard</span>
        <span class="font-label text-label-sm">Ringkasan</span>
      </a>
      <a href="#/buku-kas" class="flex flex-col items-center gap-0.5 px-2 py-1 ${activeRoute === 'buku-kas' ? 'text-light-primary' : 'text-light-on-surface-variant'}">
        <span class="material-symbols-outlined text-[22px]">receipt_long</span>
        <span class="font-label text-label-sm">Buku Kas</span>
      </a>
      <a href="#/catat-transaksi" class="inline-flex items-center justify-center gap-1 px-3 py-2 rounded bg-light-primary text-light-on-primary shadow-sm whitespace-nowrap">
        <span class="material-symbols-outlined text-[18px]">add</span>
        <span class="font-label text-label-md">Catat</span>
      </a>
      <a href="#/transparansi" class="flex flex-col items-center gap-0.5 px-2 py-1 ${activeRoute === 'transparansi' ? 'text-light-primary' : 'text-light-on-surface-variant'}">
        <span class="material-symbols-outlined text-[22px]">public</span>
        <span class="font-label text-label-sm">Situs Publik</span>
      </a>
      ${isAdmin ? `
        <a href="#/pengaturan" class="flex flex-col items-center gap-0.5 px-2 py-1 ${activeRoute === 'pengaturan' || activeRoute === 'pengguna' ? 'text-light-primary' : 'text-light-on-surface-variant'}">
          <span class="material-symbols-outlined text-[22px]">settings</span>
          <span class="font-label text-label-sm">Kelola</span>
        </a>
      ` : ''}
    </nav>
  </div>`;
}

function renderLoadingBar() {
  return `
    <div role="status" aria-live="polite" class="relative overflow-hidden w-full rounded-md bg-light-surface-container-lowest border border-light-primary/30 shadow-sm p-3.5 sm:px-4 sm:py-3 flex flex-col gap-2.5">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="relative w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <span class="material-symbols-outlined text-[20px] animate-pulse">cloud_sync</span>
            <span class="absolute -top-1 -right-1 flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-bright opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-bright border-2 border-light-surface-container-lowest"></span>
            </span>
          </div>
          <div class="flex flex-col min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-headline text-label-lg text-light-on-surface">Menyelaraskan Data</span>
              <span class="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-[11px] leading-none">Live Sync</span>
            </div>
            <span class="font-body text-body-sm text-light-on-surface-variant truncate">Menghubungkan &amp; menyinkronkan catatan kas dengan Google Spreadsheet...</span>
          </div>
        </div>
        <span class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant shrink-0">
          <span class="material-symbols-outlined text-[15px] text-light-primary animate-spin">progress_activity</span>
          <span>Google Sheets</span>
        </span>
      </div>
      <div class="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-light-primary via-emerald-bright to-light-primary sync-bar-runner"></div>
      </div>
    </div>`;
}

/* ============================================================================
 * VIEW 1: LOGIN
 * ========================================================================== */

function renderLogin() {
  return `
  <div class="min-h-screen relative flex flex-col items-center justify-center p-gutter-md lg:p-gutter-lg overflow-hidden bg-gradient-to-br from-light-primary-container via-light-surface to-light-secondary-container">
    <img src="login-bg.jpg" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none">
    <main class="relative z-10 w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl shadow-lg flex flex-col gap-gutter-lg">
      <header class="flex flex-col items-center text-center gap-gutter-sm">
        ${renderBrandLogoImg('w-16 h-16')}
        <div class="flex flex-col gap-1">
          <h1 class="font-headline text-headline-lg text-light-on-surface">${esc(STATE.settings.nama_mushola)}</h1>
          <p class="font-body text-body-md text-light-on-surface-variant">
            • ${esc(STATE.settings.nama_sekolah)} •
          </p>
        </div>
      </header>

      <form onsubmit="handleLogin(event)" class="flex flex-col gap-gutter-md">
        <div class="flex flex-col gap-1.5">
          <label for="login-email" class="font-label text-label-md text-light-on-surface">Email Pengurus</label>
          <input id="login-email" type="email" placeholder="email pengguna" required class="w-full rounded border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-emerald-brand focus:ring-emerald-bright">
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="login-pass" class="font-label text-label-md text-light-on-surface">Kata Sandi</label>
          <div class="relative flex items-center">
            <input id="login-pass" type="password" placeholder="Masukkan kata sandi" required class="w-full pr-10 rounded border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-emerald-brand focus:ring-emerald-bright">
            <button type="button" onclick="togglePass()" aria-label="Tampilkan kata sandi" class="absolute right-2.5 text-light-outline hover:text-light-on-surface">
              <span id="pass-icon" class="material-symbols-outlined text-[20px]">visibility</span>
            </button>
          </div>
        </div>

        <button id="btn-login" type="submit" class="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand transition-colors duration-state-change">
          <span class="material-symbols-outlined text-[18px]">login</span>
          <span class="font-label text-label-lg">Masuk ke Sistem</span>
        </button>
      </form>

      <div class="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm text-center">
        <span class="font-body text-body-sm text-light-on-surface-variant">Siswa, Guru, atau Wali Murid ingin melihat laporan kas?</span>
        <a href="#/transparansi" class="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change">
          <span class="material-symbols-outlined text-[18px] text-emerald-brand">public</span>
          <span>Buka Situs Publik</span>
        </a>
      </div>
    </main>
    <footer class="relative z-10 mt-gutter-lg text-center">
      <p class="font-body text-body-sm text-light-on-surface-variant">
        &copy; 2026 opit_espero. Hak Cipta Dilindungi Undang-undang.
      </p>
    </footer>
  </div>`;
}

function togglePass() {
  const input = document.getElementById('login-pass');
  const icon = document.getElementById('pass-icon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.textContent = 'visibility_off';
  } else {
    input.type = 'password';
    icon.textContent = 'visibility';
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-pass').value;
  const btn = document.getElementById('btn-login');
  btn.disabled = true;
  btn.innerHTML = `<span class="material-symbols-outlined text-[18px] animate-spin">progress_activity</span><span class="font-label text-label-lg">Memverifikasi...</span>`;

  try {
    const res = await apiPost('login', { email, password });
    STATE.token = res.token;
    STATE.user = res.user;
    localStorage.setItem('musholla_token', res.token);
    localStorage.setItem('musholla_user', JSON.stringify(res.user));
    showToast(`Selamat datang, ${res.user.nama}`);
    navigate('dashboard');
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
    btn.innerHTML = `<span class="material-symbols-outlined text-[18px]">login</span><span class="font-label text-label-lg">Masuk ke Sistem</span>`;
  }
}

function logout(silent = false) {
  if (STATE.token && !silent) {
    apiPost('logout').catch(() => {});
  }
  STATE.token = '';
  STATE.user = null;
  localStorage.removeItem('musholla_token');
  localStorage.removeItem('musholla_user');
  navigate('login');
}

/* ============================================================================
 * VIEW 2: DASHBOARD OVERVIEW
 * ========================================================================== */

function renderDashboard() {
  const funds = STATE.summary.funds || {};
  const f1 = funds['Operasional Rutin'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f2 = funds['Perawatan'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f3 = funds['Sosial'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f4 = funds['Pembangunan'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const currentYm = getLocalMonth();

  const fallbackTotals = calculateTotalsFromList(STATE.transactions);
  const totalPemasukan = STATE.summary.totalPemasukan !== undefined ? STATE.summary.totalPemasukan : fallbackTotals.totalPemasukan;
  const totalPengeluaran = STATE.summary.totalPengeluaran !== undefined ? STATE.summary.totalPengeluaran : fallbackTotals.totalPengeluaran;
  const totalSaldo = STATE.summary.totalSaldo !== undefined ? STATE.summary.totalSaldo : fallbackTotals.totalSaldo;
  const masukBlnIni = STATE.summary.totalMasukBlnIni !== undefined ? STATE.summary.totalMasukBlnIni : (f1.masukBlnIni + f2.masukBlnIni + f3.masukBlnIni);
  const keluarBlnIni = STATE.summary.totalKeluarBlnIni !== undefined ? STATE.summary.totalKeluarBlnIni : (f1.keluarBlnIni + f2.keluarBlnIni + f3.keluarBlnIni);

  const catMap = {};
  STATE.transactions
    .filter(tx => String(tx.tanggal || '').slice(0, 7) === currentYm)
    .forEach(tx => {
      const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
      if (STATE.chartFilter === 'in' && !isIn) return;
      if (STATE.chartFilter === 'out' && isIn) return;
      const key = `${tx.kategori}__${isIn ? 'in' : 'out'}`;
      if (!catMap[key]) catMap[key] = { label: tx.kategori, flow: isIn ? 'in' : 'out', total: 0 };
      catMap[key].total += Number(tx.nominal) || 0;
    });

  const catList = Object.values(catMap).sort((a, b) => b.total - a.total).slice(0, 6);
  const maxCat = Math.max(1, ...catList.map(c => c.total));
  const recentTx = STATE.transactions.slice(0, 6);

  const html = `
    <header class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-1 min-w-0">
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <h1 class="font-headline text-headline-lg text-light-on-surface">Laporan Keuangan Musholla</h1>
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
            <span class="material-symbols-outlined text-[14px]">verified</span>
            An Nur
          </span>
        </div>
        <p class="font-body text-body-md text-light-on-surface-variant">
          Periode ${formatMonthLabel(currentYm)} • Akumulasi seluruh kas musholla
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-gutter-sm">
        <button type="button" onclick="openQrModal()" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors">
          <span class="material-symbols-outlined text-[18px] text-emerald-brand">qr_code_2</span>
          <span class="font-label text-label-lg">Bagikan QR Laporan</span>
        </button>
        <a href="#/catat-transaksi" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand transition-colors">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span class="font-label text-label-lg">Catat Transaksi</span>
        </a>
      </div>
    </header>

    ${renderTotalsStrip({
      totalPemasukan,
      totalPengeluaran,
      totalSaldo,
      subIn: `Bulan ini: +${formatRupiah(masukBlnIni)}`,
      subOut: `Bulan ini: -${formatRupiah(keluarBlnIni)}`,
      subSaldo: `${STATE.transactions.length} total transaksi`
    })}

    <section aria-label="Saldo per Akun Kas" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
      ${renderFundCard('Operasional Rutin', f1, 'account_balance_wallet', 'bg-light-primary-container text-light-on-primary-container border border-light-primary/20', 'bg-light-primary-container/50 border-light-primary/25')}
      ${renderFundCard('Perawatan', f2, 'build', 'bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/20', 'bg-light-tertiary-container/55 border-light-tertiary/25')}
      ${renderFundCard('Sosial', f3, 'volunteer_activism', 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/20', 'bg-light-secondary-container/60 border-light-secondary/25')}
      ${renderFundCard('Pembangunan', f4, 'mosque', 'bg-warning-container text-on-warning-container border border-warning/20', 'bg-warning-container/55 border-warning/25')}
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
      <div class="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div class="flex flex-col gap-0.5">
            <h2 class="font-headline text-headline-md text-light-on-surface">Arus Kas per Kategori</h2>
            <p class="font-body text-body-sm text-light-on-surface-variant">Distribusi pemasukan dan pengeluaran bulan ${formatMonthLabel(currentYm)}</p>
          </div>
          <div class="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant" role="tablist">
            ${['all', 'in', 'out'].map(t => {
              const label = t === 'all' ? 'Semua' : (t === 'in' ? 'Pemasukan' : 'Pengeluaran');
              const active = STATE.chartFilter === t;
              return `<button type="button" onclick="setChartFilter('${t}')" class="px-3 py-1 rounded-sm font-label text-label-md transition-colors ${active ? 'bg-light-surface-container-lowest text-light-on-surface' : 'text-light-on-surface-variant hover:text-light-on-surface'}">${label}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="flex flex-col gap-gutter-md pt-gutter-sm">
          ${catList.length === 0
            ? `<p class="font-body text-body-md text-light-on-surface-variant py-6 text-center">Belum ada transaksi tercatat pada bulan ini.</p>`
            : catList.map(c => {
                const pct = Math.max(6, Math.round((c.total / maxCat) * 100));
                const isIn = c.flow === 'in';
                return `
                  <div class="flex flex-col gap-1.5">
                    <div class="flex items-center justify-between gap-gutter-sm">
                      <span class="font-label text-label-lg text-light-on-surface truncate">${esc(c.label)}</span>
                      <span class="font-label text-label-lg ${isIn ? 'text-success' : 'text-light-error'} tabular-nums shrink-0">${isIn ? '+' : '-'}${formatRupiah(c.total)}</span>
                    </div>
                    <div class="w-full h-3 rounded-full bg-light-surface-container-low overflow-hidden">
                      <div class="h-full ${isIn ? 'bg-emerald-brand' : 'bg-light-tertiary'} rounded-full" style="width: ${pct}%;"></div>
                    </div>
                  </div>`;
              }).join('')}
        </div>
      </div>

      <article class="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-md">
          <header class="flex items-center justify-between gap-gutter-sm">
            <div class="flex flex-col gap-0.5 min-w-0">
              <h2 class="font-headline text-title-md text-light-on-surface">Papan Transparansi QR</h2>
              <p class="font-body text-body-sm text-light-on-surface-variant">Akses baca-saja untuk siswa &amp; guru</p>
            </div>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">Aktif</span>
          </header>

          <div class="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md">
            <div id="dash-qr-mini" class="w-20 h-20 p-1 rounded bg-white border border-light-outline-variant flex items-center justify-center shrink-0"></div>
            <div class="flex flex-col gap-1 min-w-0">
              <span class="font-label text-label-md text-light-on-surface">Mading Musholla</span>
              <span class="font-mono text-mono-sm text-light-on-surface-variant truncate">#/transparansi</span>
              <span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">${esc(STATE.settings.qr_scan_count || '0')} kali dipindai</span>
            </div>
          </div>
        </div>

        <footer class="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span class="font-body text-body-sm text-light-on-surface-variant">Menunggu validasi Pembina</span>
            <span class="font-label text-label-md text-warning tabular-nums shrink-0">${STATE.summary.pendingCount || 0} Transaksi</span>
          </div>
          <a href="#/transparansi" class="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors">
            <span class="material-symbols-outlined text-[16px]">open_in_new</span>
            <span>Pratinjau Tampilan QR</span>
          </a>
        </footer>
      </article>
    </section>

    <section class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between gap-gutter-sm">
        <h2 class="font-headline text-headline-md text-light-on-surface">Transaksi Terbaru</h2>
        <a href="#/buku-kas" class="font-label text-label-md text-light-primary hover:text-emerald-brand inline-flex items-center gap-1 shrink-0">
          <span>Lihat Semua Buku Kas</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>

      ${renderRecentTableOrCards(recentTx)}
    </section>
  `;

  return renderShell('dashboard', html);
}

function renderFundCard(title, data, icon, iconClass, cardClass = 'bg-light-surface-container-lowest border-light-outline-variant') {
  return `
    <article class="h-full ${cardClass} border rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
      <header class="flex items-start justify-between gap-gutter-sm">
        <div class="flex flex-col gap-1 min-w-0">
          <span class="font-label text-label-md text-light-on-surface/80">${esc(title)}</span>
          <h2 class="font-headline text-headline-lg text-light-on-surface tabular-nums">${formatRupiah(data.saldo)}</h2>
        </div>
        <span class="inline-flex items-center justify-center w-10 h-10 rounded ${iconClass} shrink-0">
          <span class="material-symbols-outlined text-[20px]">${icon}</span>
        </span>
      </header>
      <div class="grid grid-cols-2 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant/80">
        <div class="flex flex-col gap-0.5 min-w-0">
          <span class="font-body text-body-sm text-light-on-surface-variant">Pemasukan Bln Ini</span>
          <span class="font-label text-label-lg text-success tabular-nums">+${formatRupiah(data.masukBlnIni)}</span>
        </div>
        <div class="flex flex-col gap-0.5 min-w-0">
          <span class="font-body text-body-sm text-light-on-surface-variant">Pengeluaran Bln Ini</span>
          <span class="font-label text-label-lg text-light-error tabular-nums">-${formatRupiah(data.keluarBlnIni)}</span>
        </div>
      </div>
    </article>`;
}

function renderRecentTableOrCards(txList) {
  if (!txList.length) {
    return `
      <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-2">
        <span class="material-symbols-outlined text-[36px] text-light-outline">receipt_long</span>
        <p class="font-body text-body-md text-light-on-surface-variant">Belum ada transaksi tercatat. Klik "Catat Transaksi" untuk memulai.</p>
      </div>`;
  }

  return `
    <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-light-surface-container-low border-b border-light-outline-variant">
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Tanggal</th>
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Kategori &amp; Keterangan</th>
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Akun Kas</th>
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">Nominal</th>
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Bukti</th>
              <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-light-outline-variant">
            ${txList.map(tx => {
              const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
              const valid = tx.status === 'Tervalidasi';
              return `
                <tr class="hover:bg-light-surface-container-low transition-colors">
                  <td class="px-gutter-md py-3.5 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">${formatTanggalId(tx.tanggal)}</td>
                  <td class="px-gutter-md py-3.5">
                    <div class="flex flex-col">
                      <span class="font-label text-label-lg text-light-on-surface">${esc(tx.keterangan || tx.kategori)}</span>
                      <span class="font-body text-body-sm text-light-on-surface-variant">${esc(tx.kategori)}</span>
                    </div>
                  </td>
                  <td class="px-gutter-md py-3.5 font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">${esc(tx.akun_kas)}</td>
                  <td class="px-gutter-md py-3.5 text-right font-label text-label-lg ${isIn ? 'text-success' : 'text-light-error'} tabular-nums whitespace-nowrap">
                    ${isIn ? '+' : '-'}${formatRupiah(tx.nominal)}
                  </td>
                  <td class="px-gutter-md py-3.5">
                    ${tx.bukti_url
                      ? `<button type="button" onclick="openReceiptModalById('${esc(tx.id)}')" class="inline-flex items-center gap-1 px-2 py-1 rounded bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary border border-light-outline-variant font-label text-label-sm">
                          <span class="material-symbols-outlined text-[16px]">${String(tx.bukti_nama).endsWith('.pdf') ? 'picture_as_pdf' : 'image'}</span>
                          <span>Lihat</span>
                        </button>`
                      : `<span class="font-body text-body-sm text-light-outline">-</span>`}
                  </td>
                  <td class="px-gutter-md py-3.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${valid ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'} font-label text-label-sm">
                      <span class="material-symbols-outlined text-[14px]">${valid ? 'verified' : 'schedule'}</span>
                      <span>${esc(tx.status)}</span>
                    </span>
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
}

function setChartFilter(type) {
  STATE.chartFilter = type;
  render();
  setTimeout(renderDashboardQr, 50);
}

function renderDashboardQr() {
  const el = document.getElementById('dash-qr-mini');
  if (!el || typeof QRCode === 'undefined') return;
  el.innerHTML = '';
  new QRCode(el, { text: PUBLIC_BASE_URL, width: 70, height: 70, colorDark: getActiveTheme().primaryHex, colorLight: '#ffffff' });
}

/* ============================================================================
 * VIEW 3: BUKU KAS & KWITANSI
 * ========================================================================== */

function getFilteredLedgerTransactions() {
  const f = STATE.ledgerFilters;
  return STATE.transactions.filter(tx => {
    const text = `${tx.keterangan} ${tx.kategori} ${tx.akun_kas}`.toLowerCase();
    const matchQ = !f.q || text.includes(f.q.toLowerCase());
    const matchMonth = !f.month || String(tx.tanggal || '').slice(0, 7) === f.month;
    const matchFund = f.fund === 'all' || tx.akun_kas === f.fund;
    const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
    const matchType = f.type === 'all' || (f.type === 'in' && isIn) || (f.type === 'out' && !isIn);
    const matchStatus = f.status === 'all' || tx.status === f.status;
    return matchQ && matchMonth && matchFund && matchType && matchStatus;
  });
}

function renderBukuKas() {
  const list = getFilteredLedgerTransactions();
  const totals = calculateTotalsFromList(list);
  const isAdmin = STATE.user?.role === 'admin';
  const perPage = STATE.ledgerPerPage || 10;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (STATE.ledgerPage > totalPages) STATE.ledgerPage = totalPages;
  if (STATE.ledgerPage < 1) STATE.ledgerPage = 1;
  const startIdx = (STATE.ledgerPage - 1) * perPage;
  const pageList = list.slice(startIdx, startIdx + perPage);
  const activeTx = list.find(t => t.id === STATE.selectedReceiptId) || pageList[0] || list[0] || null;

  const html = `
    <header class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-1 min-w-0">
        <h1 class="font-headline text-headline-lg text-light-on-surface">Buku Kas &amp; Penampil Kwitansi</h1>
        <p class="font-body text-body-md text-light-on-surface-variant">
          Menampilkan ${list.length} dari ${STATE.transactions.length} transaksi tercatat di Spreadsheet.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-gutter-sm">
        <button type="button" onclick="loadRouteData()" class="inline-flex items-center justify-center gap-gutter-xs px-3 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low" title="Muat ulang data terbaru">
          <span class="material-symbols-outlined text-[18px] text-light-on-surface-variant">refresh</span>
          <span class="font-label text-label-md">Segarkan</span>
        </button>
        <button type="button" onclick="exportToExcel(false)" class="inline-flex items-center justify-center gap-gutter-xs px-3 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low">
          <span class="material-symbols-outlined text-[18px] text-emerald-brand">table_view</span>
          <span class="font-label text-label-md">Export Excel</span>
        </button>
        <button type="button" onclick="exportToPdf(false)" class="inline-flex items-center justify-center gap-gutter-xs px-3 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low">
          <span class="material-symbols-outlined text-[18px] text-light-error">picture_as_pdf</span>
          <span class="font-label text-label-md">Export PDF</span>
        </button>
        <a href="#/catat-transaksi" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span class="font-label text-label-lg">Catat Transaksi</span>
        </a>
      </div>
    </header>

    <!-- Filter Toolbar -->
    <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm">
        <div class="relative flex items-center">
          <span class="material-symbols-outlined text-[18px] text-light-outline absolute left-3 pointer-events-none">search</span>
          <input type="search" value="${esc(STATE.ledgerFilters.q)}" oninput="updateLedgerFilter('q', this.value)" placeholder="Cari transaksi..." class="w-full pl-9 pr-3 py-2 rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand focus:ring-emerald-bright">
        </div>
        <div class="flex items-center gap-1">
          <input type="month" value="${esc(STATE.ledgerFilters.month)}" onchange="updateLedgerFilter('month', this.value)" class="w-full py-2 px-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-sm focus:border-emerald-brand">
          ${STATE.ledgerFilters.month ? `<button type="button" onclick="updateLedgerFilter('month', '')" title="Tampilkan semua bulan" class="px-2.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface shrink-0">Semua</button>` : ''}
        </div>
        <select onchange="updateLedgerFilter('fund', this.value)" class="w-full py-2 px-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">
          <option value="all" ${STATE.ledgerFilters.fund === 'all' ? 'selected' : ''}>Semua Akun Kas</option>
          <option value="Operasional Rutin" ${STATE.ledgerFilters.fund === 'Operasional Rutin' ? 'selected' : ''}>Operasional Rutin</option>
          <option value="Perawatan" ${STATE.ledgerFilters.fund === 'Perawatan' ? 'selected' : ''}>Perawatan</option>
          <option value="Sosial" ${STATE.ledgerFilters.fund === 'Sosial' ? 'selected' : ''}>Sosial</option>
          <option value="Pembangunan" ${STATE.ledgerFilters.fund === 'Pembangunan' ? 'selected' : ''}>Pembangunan</option>
        </select>
        <select onchange="updateLedgerFilter('type', this.value)" class="w-full py-2 px-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">
          <option value="all" ${STATE.ledgerFilters.type === 'all' ? 'selected' : ''}>Semua Jenis</option>
          <option value="in" ${STATE.ledgerFilters.type === 'in' ? 'selected' : ''}>Pemasukan</option>
          <option value="out" ${STATE.ledgerFilters.type === 'out' ? 'selected' : ''}>Pengeluaran</option>
        </select>
        <select onchange="updateLedgerFilter('status', this.value)" class="w-full py-2 px-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">
          <option value="all" ${STATE.ledgerFilters.status === 'all' ? 'selected' : ''}>Semua Status</option>
          <option value="Tervalidasi" ${STATE.ledgerFilters.status === 'Tervalidasi' ? 'selected' : ''}>Tervalidasi</option>
          <option value="Menunggu" ${STATE.ledgerFilters.status === 'Menunggu' ? 'selected' : ''}>Menunggu</option>
        </select>
      </div>
    </section>

    ${renderTotalsStrip({
      totalPemasukan: totals.totalPemasukan,
      totalPengeluaran: totals.totalPengeluaran,
      totalSaldo: totals.totalSaldo,
      subIn: `Sesuai filter (${list.length} item)`,
      subOut: STATE.ledgerFilters.month ? `Periode ${formatMonthLabel(STATE.ledgerFilters.month)}` : 'Semua periode',
      subSaldo: 'Selisih masuk & keluar terfilter'
    })}

    <!-- Ledger + Side Preview -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
      <div class="lg:col-span-8">
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th class="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Tanggal</th>
                  <th class="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Keterangan &amp; Kategori</th>
                  <th class="px-3 py-3 font-label text-label-md text-light-on-surface-variant text-right">Nominal</th>
                  <th class="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Kwitansi</th>
                  <th class="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-light-outline-variant">
                ${pageList.length === 0
                  ? `<tr><td colspan="5" class="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">
                      Tidak ada transaksi sesuai filter.
                      ${STATE.transactions.length > 0 ? `<button type="button" onclick="resetLedgerFilters()" class="ml-2 text-light-primary font-label underline">Tampilkan semua (${STATE.transactions.length})</button>` : ''}
                    </td></tr>`
                  : pageList.map(tx => {
                      const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
                      const valid = tx.status === 'Tervalidasi';
                      const isSelected = activeTx && activeTx.id === tx.id;
                      return `
                        <tr onclick="selectLedgerReceipt('${esc(tx.id)}')" class="cursor-pointer transition-colors ${isSelected ? 'bg-light-primary-container/25' : 'hover:bg-light-surface-container-low'}">
                          <td class="px-3 py-3.5 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">${formatTanggalId(tx.tanggal)}</td>
                          <td class="px-3 py-3.5">
                            <div class="flex flex-col gap-0.5">
                              <span class="font-body text-body-md text-light-on-surface">${esc(tx.keterangan || tx.kategori)}</span>
                              <div class="flex flex-wrap items-center gap-1.5">
                                <span class="font-body text-body-sm text-light-on-surface-variant">${esc(tx.akun_kas)}</span>
                                <span class="px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm">${esc(tx.kategori)}</span>
                              </div>
                            </div>
                          </td>
                          <td class="px-3 py-3.5 text-right font-label text-label-lg ${isIn ? 'text-success' : 'text-light-error'} tabular-nums whitespace-nowrap">
                            ${isIn ? '+' : '-'}${formatRupiah(tx.nominal)}
                          </td>
                          <td class="px-3 py-3.5">
                            ${tx.bukti_url
                              ? `<span class="inline-flex items-center gap-1 px-2 py-1 rounded ${isSelected ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant'} font-label text-label-sm">
                                  <span class="material-symbols-outlined text-[14px]">${String(tx.bukti_nama).endsWith('.pdf') ? 'picture_as_pdf' : 'image'}</span>
                                  <span>${isSelected ? 'Aktif' : 'Lihat'}</span>
                                </span>`
                              : `<span class="font-body text-body-sm text-light-outline">-</span>`}
                          </td>
                          <td class="px-3 py-3.5 whitespace-nowrap">
                            <div class="flex items-center gap-1.5">
                              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${valid ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'} font-label text-label-sm">
                                <span class="material-symbols-outlined text-[14px]">${valid ? 'verified' : 'schedule'}</span>
                                <span>${esc(tx.status)}</span>
                              </span>
                              ${(isAdmin || !valid) ? `<button type="button" onclick="event.stopPropagation(); startEditTx('${esc(tx.id)}')" title="Edit transaksi" class="w-7 h-7 rounded bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary border border-light-outline-variant inline-flex items-center justify-center"><span class="material-symbols-outlined text-[15px]">edit</span></button>` : ''}
                            </div>
                          </td>
                        </tr>`;
                    }).join('')}
              </tbody>
            </table>
          </div>
          ${list.length > 0 ? `
            <div class="px-gutter-md py-3 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
              <span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Menampilkan ${startIdx + 1}–${Math.min(startIdx + perPage, list.length)} dari ${list.length} transaksi (Halaman ${STATE.ledgerPage} dari ${totalPages})
              </span>
              <div class="flex items-center gap-1">
                <button type="button" onclick="setLedgerPage(${STATE.ledgerPage - 1})" ${STATE.ledgerPage <= 1 ? 'disabled' : ''} class="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm ${STATE.ledgerPage <= 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-light-surface-container'}">Sebelumnya</button>
                ${Array.from({ length: totalPages }, (_, idx) => idx + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - STATE.ledgerPage) <= 1)
                  .map((p, idx, arr) => {
                    const gap = idx > 0 && p - arr[idx - 1] > 1 ? '<span class="px-1 text-light-outline">...</span>' : '';
                    return gap + `<button type="button" onclick="setLedgerPage(${p})" class="px-2.5 py-1 rounded border font-label text-label-sm tabular-nums ${p === STATE.ledgerPage ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'}">${p}</button>`;
                  }).join('')}
                <button type="button" onclick="setLedgerPage(${STATE.ledgerPage + 1})" ${STATE.ledgerPage >= totalPages ? 'disabled' : ''} class="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm ${STATE.ledgerPage >= totalPages ? 'opacity-40 cursor-not-allowed' : 'hover:bg-light-surface-container'}">Berikutnya</button>
              </div>
            </div>` : ''}
        </div>
      </div>

      <!-- Right: Side Preview Drawer -->
      <aside class="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        ${activeTx ? renderSidePreview(activeTx, isAdmin) : `<p class="font-body text-body-md text-light-on-surface-variant text-center py-6">Pilih baris transaksi untuk melihat detail dan kwitansi.</p>`}
      </aside>
    </section>
  `;

  return renderShell('buku-kas', html);
}

function renderSidePreview(tx, isAdmin) {
  const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
  const valid = tx.status === 'Tervalidasi';
  const isPdf = String(tx.bukti_nama || '').toLowerCase().endsWith('.pdf');

  return `
    <header class="flex items-start justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
      <div class="flex flex-col min-w-0">
        <span class="font-label text-label-md text-light-on-surface-variant">Pratinjau Bukti Kwitansi</span>
        <h2 class="font-headline text-title-md text-light-on-surface truncate">${esc(tx.keterangan || tx.kategori)}</h2>
      </div>
      <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${valid ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'} font-label text-label-sm shrink-0">${esc(tx.status)}</span>
    </header>

    <div class="relative rounded-md bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex items-center justify-center p-gutter-sm min-h-60">
      ${!tx.bukti_url
        ? `<div class="flex flex-col items-center gap-1 text-light-outline py-8"><span class="material-symbols-outlined text-[32px]">hide_image</span><span class="font-body text-body-sm">Tidak ada lampiran bukti</span></div>`
        : isPdf
          ? `<div class="flex flex-col items-center gap-2 py-8 text-center">
              <span class="material-symbols-outlined text-[42px] text-light-error">picture_as_pdf</span>
              <span class="font-label text-label-md text-light-on-surface">${esc(tx.bukti_nama)}</span>
              <a href="${esc(tx.bukti_url)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm">Buka PDF di Drive</a>
            </div>`
          : `<img src="${esc(tx.bukti_url)}" alt="Bukti kwitansi" class="w-full h-60 object-contain rounded transition-transform duration-state-change" style="transform: scale(${STATE.receiptZoom});">
             <div class="absolute bottom-2 right-2 flex items-center gap-1 bg-light-surface-container-lowest border border-light-outline-variant rounded px-1.5 py-1 shadow-sm">
               <button type="button" onclick="zoomSideReceipt(-0.15)" class="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-light-surface-container-low"><span class="material-symbols-outlined text-[18px]">zoom_out</span></button>
               <span class="font-mono text-mono-sm text-light-on-surface-variant px-1 tabular-nums">${Math.round(STATE.receiptZoom * 100)}%</span>
               <button type="button" onclick="zoomSideReceipt(0.15)" class="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-light-surface-container-low"><span class="material-symbols-outlined text-[18px]">zoom_in</span></button>
             </div>`}
    </div>

    <div class="flex flex-col gap-gutter-xs text-body-sm">
      <div class="flex items-center justify-between gap-gutter-sm">
        <span class="text-light-on-surface-variant">Nominal</span>
        <span class="font-label text-label-lg ${isIn ? 'text-success' : 'text-light-error'} tabular-nums">${isIn ? '+' : '-'}${formatRupiah(tx.nominal)}</span>
      </div>
      <div class="flex items-center justify-between gap-gutter-sm">
        <span class="text-light-on-surface-variant">Tanggal</span>
        <span class="font-mono text-mono-sm text-light-on-surface">${formatTanggalId(tx.tanggal)}</span>
      </div>
      <div class="flex items-center justify-between gap-gutter-sm">
        <span class="text-light-on-surface-variant">Diinput oleh</span>
        <span class="font-body text-body-sm text-light-on-surface">${esc(tx.dibuat_oleh || '-')}</span>
      </div>
      ${tx.bukti_url ? `
        <div class="flex items-center justify-between gap-gutter-sm">
          <span class="text-light-on-surface-variant">Berkas Drive</span>
          <a href="${esc(tx.bukti_url)}" target="_blank" rel="noopener" class="font-label text-label-sm text-light-primary hover:underline truncate max-w-[180px]">Buka di Google Drive ↗</a>
        </div>` : ''}
    </div>

    ${(isAdmin || !valid) ? `
      <div class="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
        <button type="button" onclick="startEditTx('${esc(tx.id)}')" class="inline-flex items-center justify-center gap-1 px-3 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-primary-container font-label text-label-md">
          <span class="material-symbols-outlined text-[16px]">edit</span>
          <span>Edit</span>
        </button>
        ${isAdmin ? `
          ${!valid
            ? `<button type="button" onclick="validateTx('${esc(tx.id)}', 'Tervalidasi')" class="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand font-label text-label-md">
                <span class="material-symbols-outlined text-[16px]">verified</span>
                <span>Validasi</span>
              </button>`
            : `<button type="button" onclick="validateTx('${esc(tx.id)}', 'Menunggu')" class="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-md">
                <span>Batal Validasi</span>
              </button>`}
          <button type="button" onclick="deleteTx('${esc(tx.id)}')" class="px-3 py-2 rounded bg-light-error-container text-light-on-error-container hover:bg-light-error hover:text-white font-label text-label-md inline-flex items-center justify-center" title="Hapus Transaksi">
            <span class="material-symbols-outlined text-[18px]">delete</span>
          </button>
        ` : ''}
      </div>` : ''}
  `;
}

function setLedgerPage(page) {
  STATE.ledgerPage = Math.max(1, page);
  render();
}

function updateLedgerFilter(key, val) {
  STATE.ledgerFilters[key] = val;
  STATE.ledgerPage = 1;
  render();
}

function resetLedgerFilters() {
  STATE.ledgerFilters = { q: '', month: '', fund: 'all', type: 'all', status: 'all' };
  STATE.ledgerPage = 1;
  render();
}

function selectLedgerReceipt(id) {
  STATE.selectedReceiptId = id;
  STATE.receiptZoom = 1;
  render();
}

function zoomSideReceipt(delta) {
  STATE.receiptZoom = Math.min(1.75, Math.max(0.75, STATE.receiptZoom + delta));
  render();
}

async function validateTx(id, status) {
  try {
    await apiPost('updateTransactionStatus', { id, status });
    showToast(`Status transaksi diperbarui menjadi ${status}.`);
    await loadRouteData();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteTx(id) {
  if (!confirm('Hapus transaksi ini secara permanen dari Spreadsheet?')) return;
  try {
    await apiPost('deleteTransaction', { id });
    showToast('Transaksi berhasil dihapus.');
    STATE.selectedReceiptId = null;
    await loadRouteData();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* ============================================================================
 * VIEW 4: CATAT TRANSAKSI & UPLOAD KWITANSI
 * ========================================================================== */

function startEditTx(id) {
  const tx = STATE.transactions.find(t => t.id === id);
  if (!tx) {
    showToast('Data transaksi tidak ditemukan.', 'error');
    return;
  }
  const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
  STATE.uploadDraft = {
    editingId: tx.id,
    existingBuktiNama: tx.bukti_nama || '',
    existingBuktiUrl: tx.bukti_url || '',
    jenis: isIn ? 'pemasukan' : 'pengeluaran',
    tanggal: String(tx.tanggal || getLocalToday()).slice(0, 10),
    nominal: String(tx.nominal || ''),
    akun_kas: tx.akun_kas || (isIn ? 'Operasional Rutin' : 'Perawatan'),
    kategori: tx.kategori || 'Lain-lain',
    keterangan: tx.keterangan || '',
    fileBase64: '',
    fileName: '',
    fileMime: '',
    fileMeta: '',
    previewDataUrl: ''
  };
  navigate('catat-transaksi');
}

function cancelEditTx() {
  const wasEditing = Boolean(STATE.uploadDraft.editingId);
  STATE.uploadDraft = createEmptyTxDraft();
  navigate(wasEditing ? 'buku-kas' : 'dashboard');
}

function syncTxDraftFromDom() {
  const dateEl = document.getElementById('tx-date');
  const amtEl = document.getElementById('tx-amount');
  const fundEl = document.getElementById('tx-fund');
  const catEl = document.getElementById('tx-category');
  const notesEl = document.getElementById('tx-notes');

  if (dateEl) STATE.uploadDraft.tanggal = dateEl.value;
  if (amtEl) STATE.uploadDraft.nominal = amtEl.value;
  if (fundEl) STATE.uploadDraft.akun_kas = fundEl.value;
  if (catEl) STATE.uploadDraft.kategori = catEl.value;
  if (notesEl) STATE.uploadDraft.keterangan = notesEl.value;
}

function updateTxDraftField(key, value) {
  STATE.uploadDraft[key] = value;
}

function onAkunKasChange(val) {
  syncTxDraftFromDom();
  const jenisKey = STATE.uploadDraft.jenis === 'pemasukan' ? 'pemasukan' : 'pengeluaran';
  const map = KAS_DATA[jenisKey];
  STATE.uploadDraft.akun_kas = val;
  const cats = map[val] || [];
  STATE.uploadDraft.kategori = cats[0] || '';
  render();
}

function renderCatatTransaksi() {
  const d = STATE.uploadDraft;
  const isIn = d.jenis === 'pemasukan';
  const map = KAS_DATA[isIn ? 'pemasukan' : 'pengeluaran'];
  const funds = Object.keys(map);
  if (!map[d.akun_kas]) {
    d.akun_kas = funds[0];
  }
  const categories = map[d.akun_kas] || [];
  if (!categories.includes(d.kategori)) {
    d.kategori = categories[0] || '';
  }

  const isEdit = Boolean(d.editingId);
  const html = `
    <header class="flex flex-col gap-1">
      <button type="button" onclick="cancelEditTx()" class="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary w-fit">
        <span class="material-symbols-outlined text-[18px]">arrow_back</span>
        <span>${isEdit ? 'Kembali ke Buku Kas' : 'Kembali ke Ringkasan Kas'}</span>
      </button>
      <div class="flex flex-wrap items-center gap-gutter-sm">
        <h1 class="font-headline text-headline-lg text-light-on-surface">${isEdit ? 'Edit / Revisi Transaksi' : 'Catat Transaksi Baru'}</h1>
        ${isEdit ? `<span class="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-mono text-mono-sm">${esc(d.editingId)}</span>` : ''}
      </div>
      <p class="font-body text-body-md text-light-on-surface-variant">
        ${isEdit ? 'Perbarui data transaksi yang keliru. Lampiran bukti lama tetap dipertahankan jika Anda tidak mengunggah file baru.' : 'Lengkapi detail pemasukan atau pengeluaran beserta bukti kwitansi (tersimpan otomatis di Google Drive).'}
      </p>
    </header>

    <form onsubmit="submitTransaction(event)" class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <section class="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-md text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">Detail Transaksi</h2>

        <div class="flex flex-col gap-1.5">
          <span class="font-label text-label-md text-light-on-surface">Jenis Transaksi</span>
          <div class="grid grid-cols-2 gap-gutter-sm">
            <button type="button" onclick="setJenisTx('pemasukan')" class="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded font-label text-label-lg border transition-colors ${isIn ? 'bg-emerald-brand text-white border-emerald-brand shadow-sm' : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container'}">
              <span class="material-symbols-outlined text-[18px]">arrow_downward</span>
              <span>Pemasukan</span>
            </button>
            <button type="button" onclick="setJenisTx('pengeluaran')" class="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded font-label text-label-lg border transition-colors ${!isIn ? 'bg-light-error text-white border-light-error shadow-sm' : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container'}">
              <span class="material-symbols-outlined text-[18px]">arrow_upward</span>
              <span>Pengeluaran</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div class="flex flex-col gap-1.5">
            <label for="tx-date" class="font-label text-label-md text-light-on-surface">Tanggal Transaksi</label>
            <input id="tx-date" type="date" value="${esc(d.tanggal)}" oninput="updateTxDraftField('tanggal', this.value)" onchange="updateTxDraftField('tanggal', this.value)" required class="w-full rounded border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-sm focus:border-emerald-brand focus:ring-emerald-bright">
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="tx-amount" class="font-label text-label-md text-light-on-surface">Nominal (Rp)</label>
            <div class="relative flex items-center">
              <span class="absolute left-3 font-label text-label-lg text-light-on-surface-variant">Rp</span>
              <input id="tx-amount" type="number" min="100" step="100" placeholder="15.000" value="${esc(d.nominal)}" oninput="updateTxDraftField('nominal', this.value)" required class="w-full pl-10 pr-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-label text-label-lg tabular-nums focus:border-emerald-brand focus:ring-emerald-bright">
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div class="flex flex-col gap-1.5">
            <label for="tx-fund" class="font-label text-label-md text-light-on-surface">Akun Kas (${isIn ? 'Pemasukan' : 'Pengeluaran'})</label>
            <select id="tx-fund" onchange="onAkunKasChange(this.value)" class="w-full rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">
              ${funds.map(f => `<option value="${esc(f)}" ${d.akun_kas === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="tx-category" class="font-label text-label-md text-light-on-surface">Kategori (${isIn ? 'Pemasukan' : 'Pengeluaran'})</label>
            <select id="tx-category" onchange="updateTxDraftField('kategori', this.value)" class="w-full rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">
              ${categories.map(c => `<option value="${esc(c)}" ${d.kategori === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="tx-notes" class="font-label text-label-md text-light-on-surface">Keterangan</label>
          <textarea id="tx-notes" rows="3" required oninput="updateTxDraftField('keterangan', this.value)" placeholder="Tuliskan rincian barang, sumber infaq, atau catatan transaksi..." class="w-full rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-emerald-brand">${esc(d.keterangan)}</textarea>
        </div>
      </section>

      <!-- Upload Bukti -->
      <section class="lg:col-span-5 flex flex-col gap-gutter-md">
        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
            <div class="flex flex-col">
              <h2 class="font-headline text-title-md text-light-on-surface">Bukti Kwitansi / Nota</h2>
              <p class="font-body text-body-sm text-light-on-surface-variant">Disimpan aman di Google Drive</p>
            </div>
            ${d.fileName ? `<span class="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Terlampir</span>` : ''}
          </div>

          <div class="grid grid-cols-2 gap-gutter-sm">
            <label class="cursor-pointer inline-flex flex-col items-center justify-center gap-1.5 p-3 rounded-md bg-light-primary-container text-light-on-primary-container border border-emerald-bright hover:bg-success-container transition-colors text-center">
              <span class="material-symbols-outlined text-[24px]">photo_camera</span>
              <span class="font-label text-label-md">Ambil Foto Kamera</span>
              <input type="file" accept="image/*" capture="environment" class="sr-only" onchange="handleReceiptUpload(this)">
            </label>
            <label class="cursor-pointer inline-flex flex-col items-center justify-center gap-1.5 p-3 rounded-md bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors text-center">
              <span class="material-symbols-outlined text-[24px] text-emerald-brand">upload_file</span>
              <span class="font-label text-label-md">Unggah File / PDF</span>
              <input type="file" accept="image/*,application/pdf" class="sr-only" onchange="handleReceiptUpload(this)">
            </label>
          </div>

          ${d.fileName ? `
            <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3 flex items-start gap-gutter-sm">
              ${d.previewDataUrl
                ? `<img src="${d.previewDataUrl}" alt="Pratinjau" class="w-16 h-20 object-cover rounded border border-light-outline-variant shrink-0">`
                : `<div class="w-16 h-20 rounded bg-white border border-light-outline-variant flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-[28px] text-light-error">picture_as_pdf</span></div>`}
              <div class="flex flex-col gap-1 min-w-0 flex-1">
                <span class="font-label text-label-md text-light-on-surface truncate">${esc(d.fileName)}</span>
                <span class="font-mono text-mono-sm text-light-on-surface-variant">${esc(d.fileMeta)}</span>
              </div>
              <button type="button" onclick="clearReceiptDraft()" class="w-8 h-8 rounded bg-white text-light-on-surface-variant border border-light-outline-variant hover:text-light-error inline-flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[18px]">delete</span>
              </button>
            </div>` : `
            ${isEdit && d.existingBuktiUrl ? `
              <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3 flex items-center justify-between gap-gutter-sm">
                <div class="flex flex-col gap-0.5 min-w-0">
                  <span class="font-label text-label-sm text-light-on-surface-variant">Bukti tersimpan saat ini:</span>
                  <span class="font-mono text-mono-sm text-light-on-surface truncate">${esc(d.existingBuktiNama || 'Lampiran Drive')}</span>
                </div>
                <a href="${esc(d.existingBuktiUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded bg-white text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0">Lihat ↗</a>
              </div>
            ` : `
              <p class="font-body text-body-sm text-light-on-surface-variant text-center py-4 bg-light-surface-container-low rounded border border-dashed border-light-outline-variant">
                Belum ada lampiran. Foto nota akan dikompresi otomatis sebelum diunggah.
              </p>
            `}`}
        </div>

        <div class="flex items-center justify-end gap-gutter-sm">
          <button type="button" onclick="cancelEditTx()" class="px-gutter-md py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">Batal</button>
          <button id="btn-save-tx" type="submit" class="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand font-label text-label-lg">
            <span class="material-symbols-outlined text-[18px]">check_circle</span>
            <span>${isEdit ? 'Simpan Perubahan' : 'Simpan Transaksi'}</span>
          </button>
        </div>
      </section>
    </form>
  `;

  return renderShell('catat-transaksi', html);
}

function setJenisTx(jenis) {
  syncTxDraftFromDom();
  STATE.uploadDraft.jenis = jenis;
  const map = KAS_DATA[jenis === 'pemasukan' ? 'pemasukan' : 'pengeluaran'];
  const firstFund = Object.keys(map)[0];
  STATE.uploadDraft.akun_kas = firstFund;
  STATE.uploadDraft.kategori = (map[firstFund] || [])[0] || '';
  render();
}

function clearReceiptDraft() {
  syncTxDraftFromDom();
  STATE.uploadDraft.fileBase64 = '';
  STATE.uploadDraft.fileName = '';
  STATE.uploadDraft.fileMime = '';
  STATE.uploadDraft.fileMeta = '';
  STATE.uploadDraft.previewDataUrl = '';
  render();
}

async function handleReceiptUpload(input) {
  syncTxDraftFromDom();
  const file = input.files && input.files[0];
  if (!file) return;

  const origKb = Math.max(1, Math.round(file.size / 1024));
  if (file.type === 'application/pdf') {
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran file PDF maksimal 5 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      STATE.uploadDraft.fileBase64 = reader.result;
      STATE.uploadDraft.fileName = file.name;
      STATE.uploadDraft.fileMime = 'application/pdf';
      STATE.uploadDraft.fileMeta = `${origKb} KB • PDF`;
      STATE.uploadDraft.previewDataUrl = '';
      render();
    };
    reader.readAsDataURL(file);
  } else {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1280;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.78);
        const compKb = Math.max(1, Math.round((compressed.length * 3) / 4 / 1024));
        STATE.uploadDraft.fileBase64 = compressed;
        STATE.uploadDraft.fileName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        STATE.uploadDraft.fileMime = 'image/jpeg';
        STATE.uploadDraft.fileMeta = `${compKb} KB • JPG (asal ${origKb} KB)`;
        STATE.uploadDraft.previewDataUrl = compressed;
        render();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }
}

async function submitTransaction(e) {
  e.preventDefault();
  syncTxDraftFromDom();
  const btn = document.getElementById('btn-save-tx');
  btn.disabled = true;
  btn.innerHTML = `<span class="material-symbols-outlined text-[18px] animate-spin">progress_activity</span><span>Menyimpan & Mengunggah...</span>`;

  try {
    const payload = {
      tanggal: STATE.uploadDraft.tanggal || getLocalToday(),
      jenis: STATE.uploadDraft.jenis,
      nominal: Number(STATE.uploadDraft.nominal),
      akun_kas: STATE.uploadDraft.akun_kas,
      kategori: STATE.uploadDraft.kategori,
      keterangan: STATE.uploadDraft.keterangan.trim(),
      fileBase64: STATE.uploadDraft.fileBase64,
      fileName: STATE.uploadDraft.fileName,
      fileMime: STATE.uploadDraft.fileMime,
      fileMeta: STATE.uploadDraft.fileMeta
    };

    const isEdit = Boolean(STATE.uploadDraft.editingId);
    const res = isEdit
      ? await apiPost('updateTransaction', { id: STATE.uploadDraft.editingId, payload })
      : await apiPost('createTransaction', { payload });
    const savedTx = res.data;

    STATE.ledgerFilters = {
      q: '',
      month: '',
      fund: 'all',
      type: 'all',
      status: 'all'
    };
    if (savedTx && savedTx.id) {
      STATE.transactions = [savedTx, ...STATE.transactions.filter(t => t.id !== savedTx.id)];
      STATE.selectedReceiptId = savedTx.id;
      STATE.ledgerPage = 1;
    }

    STATE.uploadDraft = createEmptyTxDraft();
    showToast(isEdit ? 'Perubahan transaksi berhasil disimpan!' : 'Transaksi berhasil dicatat ke Spreadsheet & Drive!');
    navigate('buku-kas');
  } catch (err) {
    showToast(err.message, 'error');
    btn.disabled = false;
    const isEdit = Boolean(STATE.uploadDraft.editingId);
    btn.innerHTML = `<span class="material-symbols-outlined text-[18px]">check_circle</span><span>${isEdit ? 'Simpan Perubahan' : 'Simpan Transaksi'}</span>`;
  }
}

/* ============================================================================
 * VIEW 5: TRANSPARANSI QR PUBLIK (BACA-SAJA, TANPA LOGIN)
 * ========================================================================== */

function getPublicFilteredTx() {
  return STATE.transactions.filter(tx => {
    if (STATE.publicRecapMode === 'mingguan') {
      const today = new Date();
      const weekAgo = new Date(today.getTime() - 7 * 86400000).toISOString().slice(0, 10);
      return String(tx.tanggal || '') >= weekAgo;
    }
    return !STATE.publicMonth || String(tx.tanggal || '').slice(0, 7) === STATE.publicMonth;
  });
}

function renderTransparansi() {
  const funds = STATE.summary.funds || {};
  const f1 = funds['Operasional Rutin'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f2 = funds['Perawatan'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f3 = funds['Sosial'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const f4 = funds['Pembangunan'] || { saldo: 0, masukBlnIni: 0, keluarBlnIni: 0 };
  const list = getPublicFilteredTx();

  const fallbackTotals = calculateTotalsFromList(STATE.transactions);
  const totalPemasukan = STATE.summary.totalPemasukan !== undefined ? STATE.summary.totalPemasukan : fallbackTotals.totalPemasukan;
  const totalPengeluaran = STATE.summary.totalPengeluaran !== undefined ? STATE.summary.totalPengeluaran : fallbackTotals.totalPengeluaran;
  const totalSaldo = STATE.summary.totalSaldo !== undefined ? STATE.summary.totalSaldo : fallbackTotals.totalSaldo;
  const periodTotals = calculateTotalsFromList(list);

  return `
  <div class="min-h-screen flex flex-col bg-light-surface">
    <header class="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md lg:px-gutter-xl py-4">
      <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-md min-w-0">
          ${renderBrandLogoImg('w-12 h-12')}
          <div class="flex flex-col min-w-0">
            <div class="flex flex-wrap items-center gap-gutter-sm">
              <h1 class="font-headline text-headline-md text-light-on-surface">Laporan Transparansi Kas ${esc(STATE.settings.nama_mushola)}</h1>
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                <span class="material-symbols-outlined text-[14px]">visibility</span>
                Akses Publik Baca-Saja
              </span>
            </div>
            <p class="font-body text-body-sm text-light-on-surface-variant">
              ${esc(STATE.settings.nama_sekolah)} • ${esc(STATE.settings.alamat_sekolah)} • Dana Terpisah dari BOS Sekolah
            </p>
          </div>
        </div>
        <a href="#/${STATE.token ? 'dashboard' : 'login'}" class="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface font-label text-label-md">
          <span class="material-symbols-outlined text-[16px]">${STATE.token ? 'arrow_back' : 'login'}</span>
          <span>${STATE.token ? 'Dashboard Pengurus' : 'Masuk Pengurus'}</span>
        </a>
      </div>
    </header>

    <main class="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg">
      ${STATE.loading ? renderLoadingBar() : ''}

      <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <div class="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
            <button type="button" onclick="setPublicMode('bulanan')" class="px-3 py-1.5 rounded-sm font-label text-label-md ${STATE.publicRecapMode === 'bulanan' ? 'bg-light-surface-container-lowest text-light-on-surface' : 'text-light-on-surface-variant'}">Rekap Bulanan</button>
            <button type="button" onclick="setPublicMode('mingguan')" class="px-3 py-1.5 rounded-sm font-label text-label-md ${STATE.publicRecapMode === 'mingguan' ? 'bg-light-surface-container-lowest text-light-on-surface' : 'text-light-on-surface-variant'}">7 Hari Terakhir</button>
          </div>
          ${STATE.publicRecapMode === 'bulanan' ? `
            <input type="month" value="${esc(STATE.publicMonth)}" onchange="setPublicMonth(this.value)" class="py-1.5 px-3 rounded border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-sm focus:border-emerald-brand">` : ''}
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button type="button" onclick="exportToExcel(true)" class="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-md">
            <span class="material-symbols-outlined text-[18px] text-emerald-brand">table_view</span>
            <span>Unduh Rekap Excel</span>
          </button>
          <button type="button" onclick="exportToPdf(true)" class="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand font-label text-label-md">
            <span class="material-symbols-outlined text-[18px]">picture_as_pdf</span>
            <span>Unduh Rekap PDF</span>
          </button>
        </div>
      </section>

      ${renderTotalsStrip({
        totalPemasukan,
        totalPengeluaran,
        totalSaldo,
        subIn: `Periode dipilih: +${formatRupiah(periodTotals.totalPemasukan)}`,
        subOut: `Periode dipilih: -${formatRupiah(periodTotals.totalPengeluaran)}`,
        subSaldo: 'Akumulasi seluruh kas tervalidasi'
      })}

      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        ${renderFundCard('Operasional Rutin', f1, 'account_balance_wallet', 'bg-light-primary-container text-light-on-primary-container border border-light-primary/20', 'bg-light-primary-container/50 border-light-primary/25')}
        ${renderFundCard('Perawatan', f2, 'build', 'bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/20', 'bg-light-tertiary-container/55 border-light-tertiary/25')}
        ${renderFundCard('Sosial', f3, 'volunteer_activism', 'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/20', 'bg-light-secondary-container/60 border-light-secondary/25')}
        ${renderFundCard('Pembangunan', f4, 'mosque', 'bg-warning-container text-on-warning-container border border-warning/20', 'bg-warning-container/55 border-warning/25')}
      </section>

      ${renderPublicChartsSection(list)}

      <section class="flex flex-col gap-gutter-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-headline text-headline-md text-light-on-surface">
            ${STATE.publicRecapMode === 'mingguan' ? 'Rekap Transaksi Tervalidasi (7 Hari Terakhir)' : `Rekap Transaksi Tervalidasi (${formatMonthLabel(STATE.publicMonth)})`}
          </h2>
          <span class="font-label text-label-md text-light-on-surface-variant tabular-nums">
            Masuk: +${formatRupiah(periodTotals.totalPemasukan)} • Keluar: -${formatRupiah(periodTotals.totalPengeluaran)}
          </span>
        </div>

        <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Tanggal</th>
                  <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Uraian Transaksi</th>
                  <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Akun Kas</th>
                  <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">Nominal</th>
                  <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Bukti</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-light-outline-variant">
                ${list.length === 0
                  ? `<tr><td colspan="5" class="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">Belum ada transaksi tervalidasi pada periode ini.</td></tr>`
                  : list.map(tx => {
                      const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
                      return `
                        <tr>
                          <td class="px-gutter-md py-3.5 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">${formatTanggalId(tx.tanggal)}</td>
                          <td class="px-gutter-md py-3.5 font-body text-body-md text-light-on-surface">${esc(tx.keterangan || tx.kategori)}</td>
                          <td class="px-gutter-md py-3.5 font-body text-body-sm text-light-on-surface-variant">${esc(tx.akun_kas)}</td>
                          <td class="px-gutter-md py-3.5 text-right font-label text-label-lg ${isIn ? 'text-success' : 'text-light-error'} tabular-nums whitespace-nowrap">${isIn ? '+' : '-'}${formatRupiah(tx.nominal)}</td>
                          <td class="px-gutter-md py-3.5">
                            ${tx.bukti_url ? `<button type="button" onclick="openReceiptModalById('${esc(tx.id)}')" class="text-light-primary hover:underline font-label text-label-sm">Lihat Nota</button>` : '-'}
                          </td>
                        </tr>`;
                    }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div class="flex flex-col gap-0.5">
          <span class="font-body text-body-sm text-light-on-surface-variant">Mengetahui, Kepala Sekolah</span>
          <span class="font-label text-label-lg text-light-on-surface">${esc(STATE.settings.nama_kepsek)}</span>
        </div>
        <div class="flex flex-col gap-0.5">
          <span class="font-body text-body-sm text-light-on-surface-variant">Bendahara Musholla</span>
          <span class="font-label text-label-lg text-light-on-surface">${esc(STATE.settings.nama_bendahara)}</span>
        </div>
      </footer>
      ${renderAppFooter()}
    </main>
  </div>`;
}


function setPublicChartScope(scope) {
  STATE.publicChartScope = scope === 'periode' ? 'periode' : 'akumulasi';
  render();
}

function formatCompactRupiah(num, withRp = true) {
  const n = Number(num) || 0;
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  const prefix = withRp ? 'Rp ' : '';
  if (abs === 0) return `${prefix}0`;
  if (abs >= 1e9) return `${sign}${prefix}${(abs / 1e9).toFixed(1).replace('.0', '').replace('.', ',')} M`;
  if (abs >= 1e6) return `${sign}${prefix}${(abs / 1e6).toFixed(1).replace('.0', '').replace('.', ',')} jt`;
  if (abs >= 1e3) return `${sign}${prefix}${Math.round(abs / 1e3)} rb`;
  return `${sign}${prefix}${abs.toLocaleString('id-ID')}`;
}

function getNiceAxisMax(maxVal) {
  if (!maxVal || maxVal <= 0) return 100000;
  const exp = Math.pow(10, Math.floor(Math.log10(maxVal)));
  const frac = maxVal / exp;
  let nice = 10;
  if (frac <= 1) nice = 1;
  else if (frac <= 1.5) nice = 1.5;
  else if (frac <= 2) nice = 2;
  else if (frac <= 2.5) nice = 2.5;
  else if (frac <= 3) nice = 3;
  else if (frac <= 4) nice = 4;
  else if (frac <= 5) nice = 5;
  else if (frac <= 6) nice = 6;
  else if (frac <= 8) nice = 8;
  return nice * exp;
}

function renderPublicAccountBarChart(txList, scopeLabel) {
  const accounts = ['Operasional Rutin', 'Perawatan', 'Sosial', 'Pembangunan'];
  const shortLabels = {
    'Operasional Rutin': 'Operasional',
    'Perawatan': 'Perawatan',
    'Sosial': 'Sosial',
    'Pembangunan': 'Pembangunan'
  };

  const stats = accounts.map(acc => ({ name: acc, short: shortLabels[acc] || acc, in: 0, out: 0 }));
  txList.forEach(tx => {
    const idx = accounts.indexOf(tx.akun_kas);
    if (idx === -1) return;
    const amt = Number(tx.nominal) || 0;
    if (String(tx.jenis).toLowerCase() === 'pemasukan') stats[idx].in += amt;
    else stats[idx].out += amt;
  });

  const rawMax = Math.max(0, ...stats.map(s => Math.max(s.in, s.out)));
  const axisMax = getNiceAxisMax(rawMax);

  const W = 560;
  const H = 240;
  const padL = 62;
  const padR = 16;
  const padT = 22;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const groupW = plotW / accounts.length;
  const barW = Math.min(28, groupW * 0.28);
  const gap = 6;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(frac => {
    const y = padT + plotH - frac * plotH;
    const val = Math.round(axisMax * frac);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgb(var(--c-outline-variant))" stroke-dasharray="${frac === 0 ? '' : '3 3'}" stroke-width="1" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="rgb(var(--c-on-surface-variant))" font-size="10.5" font-family="Reddit Mono, monospace">${esc(formatCompactRupiah(val))}</text>
    `;
  }).join('');

  const bars = stats.map((s, i) => {
    const cx = padL + groupW * (i + 0.5);
    const hIn = rawMax > 0 ? Math.max(s.in > 0 ? 4 : 0, (s.in / axisMax) * plotH) : 0;
    const hOut = rawMax > 0 ? Math.max(s.out > 0 ? 4 : 0, (s.out / axisMax) * plotH) : 0;
    const xIn = cx - gap / 2 - barW;
    const xOut = cx + gap / 2;
    const yIn = padT + plotH - hIn;
    const yOut = padT + plotH - hOut;

    return `
      <g>
        <rect x="${xIn.toFixed(1)}" y="${yIn.toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="4" fill="rgb(var(--c-primary))" class="transition-opacity hover:opacity-80">
          <title>${esc(s.name)} — Pemasukan: +${formatRupiah(s.in)}</title>
        </rect>
        ${s.in > 0 ? `<text x="${(xIn + barW / 2).toFixed(1)}" y="${(yIn - 5).toFixed(1)}" text-anchor="middle" fill="rgb(var(--c-primary))" font-size="9.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(formatCompactRupiah(s.in, false))}</text>` : ''}
        <rect x="${xOut.toFixed(1)}" y="${yOut.toFixed(1)}" width="${barW}" height="${hOut.toFixed(1)}" rx="4" fill="rgb(var(--c-tertiary))" class="transition-opacity hover:opacity-80">
          <title>${esc(s.name)} — Pengeluaran: -${formatRupiah(s.out)}</title>
        </rect>
        ${s.out > 0 ? `<text x="${(xOut + barW / 2).toFixed(1)}" y="${(yOut - 5).toFixed(1)}" text-anchor="middle" fill="rgb(var(--c-tertiary))" font-size="9.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(formatCompactRupiah(s.out, false))}</text>` : ''}
        <text x="${cx.toFixed(1)}" y="${H - 16}" text-anchor="middle" fill="rgb(var(--c-on-surface))" font-size="11.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(s.short)}</text>
      </g>
    `;
  }).join('');

  return `
    <article class="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
      <header class="flex flex-wrap items-start justify-between gap-gutter-sm">
        <div class="flex flex-col gap-0.5 min-w-0">
          <h3 class="font-headline text-title-md text-light-on-surface">Diagram Batang per Akun Kas</h3>
          <p class="font-body text-body-sm text-light-on-surface-variant">Perbandingan pemasukan &amp; pengeluaran (${esc(scopeLabel)})</p>
        </div>
        <div class="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant shrink-0">
          <button type="button" onclick="setPublicChartScope('akumulasi')" class="px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${STATE.publicChartScope === 'akumulasi' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-on-surface'}">Akumulasi</button>
          <button type="button" onclick="setPublicChartScope('periode')" class="px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${STATE.publicChartScope === 'periode' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-on-surface'}">Periode Dipilih</button>
        </div>
      </header>

      <div class="w-full overflow-x-auto">
        <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[420px] h-auto select-none" role="img" aria-label="Diagram batang pemasukan dan pengeluaran per akun kas">
          ${gridLines}
          ${bars}
        </svg>
      </div>

      <footer class="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
        <div class="flex items-center gap-gutter-md">
          <span class="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
            <span class="w-3 h-3 rounded-sm inline-block" style="background-color: rgb(var(--c-primary));"></span>
            Pemasukan
          </span>
          <span class="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
            <span class="w-3 h-3 rounded-sm inline-block" style="background-color: rgb(var(--c-tertiary));"></span>
            Pengeluaran
          </span>
        </div>
        <span class="font-body text-body-sm text-light-on-surface-variant">${txList.length} transaksi tervalidasi</span>
      </footer>
    </article>
  `;
}

function renderPublicDonutCard(txList, scopeLabel) {
  const totals = calculateTotalsFromList(txList);
  const sumFlow = totals.totalPemasukan + totals.totalPengeluaran;
  const pctIn = sumFlow > 0 ? Math.round((totals.totalPemasukan / sumFlow) * 100) : 0;
  const pctOut = sumFlow > 0 ? 100 - pctIn : 0;

  const r = 56;
  const circ = 2 * Math.PI * r;
  const dashIn = sumFlow > 0 ? (totals.totalPemasukan / sumFlow) * circ : 0;
  const dashOut = sumFlow > 0 ? circ - dashIn : 0;

  const catTotals = {};
  txList.forEach(tx => {
    const key = tx.kategori || 'Lain-lain';
    const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
    if (!catTotals[key]) catTotals[key] = { name: key, total: 0, isIn };
    catTotals[key].total += Number(tx.nominal) || 0;
  });
  const topCats = Object.values(catTotals).sort((a, b) => b.total - a.total).slice(0, 4);
  const maxCat = Math.max(1, ...topCats.map(c => c.total));

  return `
    <article class="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
      <header class="flex flex-col gap-0.5">
        <h3 class="font-headline text-title-md text-light-on-surface">Proporsi &amp; Kategori Terbesar</h3>
        <p class="font-body text-body-sm text-light-on-surface-variant">Rasio arus kas (${esc(scopeLabel)})</p>
      </header>

      <div class="flex flex-wrap sm:flex-nowrap items-center gap-gutter-md">
        <div class="relative w-36 h-36 shrink-0 mx-auto sm:mx-0">
          <svg viewBox="0 0 150 150" class="w-full h-full -rotate-90" role="img" aria-label="Diagram donat proporsi pemasukan dan pengeluaran">
            <circle cx="75" cy="75" r="${r}" fill="none" stroke="rgb(var(--c-surface-container-high))" stroke-width="18" />
            ${sumFlow > 0 ? `
              <circle cx="75" cy="75" r="${r}" fill="none" stroke="rgb(var(--c-tertiary))" stroke-width="18" stroke-dasharray="${dashOut.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-dashIn).toFixed(2)}" />
              <circle cx="75" cy="75" r="${r}" fill="none" stroke="rgb(var(--c-primary))" stroke-width="18" stroke-dasharray="${dashIn.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="0" />
            ` : ''}
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
            <span class="font-headline text-headline-md text-light-on-surface tabular-nums">${pctIn}%</span>
            <span class="font-label text-label-sm text-light-on-surface-variant">Pemasukan</span>
          </div>
        </div>

        <div class="flex-1 min-w-0 flex flex-col gap-gutter-sm w-full">
          <div class="p-2.5 rounded bg-light-primary-container/60 border border-light-primary/25 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: rgb(var(--c-primary));"></span>
              <span class="font-label text-label-sm text-light-on-primary-container truncate">Masuk (${pctIn}%)</span>
            </div>
            <span class="font-label text-label-md text-light-primary tabular-nums shrink-0">${formatCompactRupiah(totals.totalPemasukan)}</span>
          </div>
          <div class="p-2.5 rounded bg-light-tertiary-container/60 border border-light-tertiary/25 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: rgb(var(--c-tertiary));"></span>
              <span class="font-label text-label-sm text-light-on-tertiary-container truncate">Keluar (${pctOut}%)</span>
            </div>
            <span class="font-label text-label-md text-light-tertiary tabular-nums shrink-0">${formatCompactRupiah(totals.totalPengeluaran)}</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-2 pt-gutter-sm border-t border-light-outline-variant">
        <span class="font-label text-label-sm text-light-on-surface-variant">Top Kategori (${esc(scopeLabel)})</span>
        ${topCats.length === 0
          ? `<p class="font-body text-body-sm text-light-on-surface-variant py-2">Belum ada transaksi pada cakupan ini.</p>`
          : topCats.map(c => {
              const pct = Math.max(8, Math.round((c.total / maxCat) * 100));
              return `
                <div class="flex flex-col gap-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-body text-body-sm text-light-on-surface truncate">${esc(c.name)}</span>
                    <span class="font-label text-label-sm ${c.isIn ? 'text-light-primary' : 'text-light-tertiary'} tabular-nums shrink-0">${formatRupiah(c.total)}</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                    <div class="h-full rounded-full ${c.isIn ? 'bg-light-primary' : 'bg-light-tertiary'}" style="width:${pct}%;"></div>
                  </div>
                </div>
              `;
            }).join('')}
      </div>
    </article>
  `;
}

function renderPublicMonthlyTrendChart(allTx) {
  const monthMap = {};
  allTx.forEach(tx => {
    const ym = String(tx.tanggal || '').slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(ym)) return;
    if (!monthMap[ym]) monthMap[ym] = { ym, in: 0, out: 0 };
    const amt = Number(tx.nominal) || 0;
    if (String(tx.jenis).toLowerCase() === 'pemasukan') monthMap[ym].in += amt;
    else monthMap[ym].out += amt;
  });

  const months = Object.values(monthMap)
    .sort((a, b) => a.ym.localeCompare(b.ym))
    .slice(-6);

  if (!months.length) return '';

  const shortBulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const fmtYmShort = (ym) => {
    const [y, m] = ym.split('-');
    return `${shortBulan[parseInt(m, 10) - 1] || m} '${y.slice(2)}`;
  };

  const rawMax = Math.max(0, ...months.map(m => Math.max(m.in, m.out)));
  const axisMax = getNiceAxisMax(rawMax);

  const W = 820;
  const H = 220;
  const padL = 64;
  const padR = 16;
  const padT = 22;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const groupW = plotW / months.length;
  const barW = Math.min(26, groupW * 0.28);
  const gap = 5;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(frac => {
    const y = padT + plotH - frac * plotH;
    const val = Math.round(axisMax * frac);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgb(var(--c-outline-variant))" stroke-dasharray="${frac === 0 ? '' : '3 3'}" stroke-width="1" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="rgb(var(--c-on-surface-variant))" font-size="10.5" font-family="Reddit Mono, monospace">${esc(formatCompactRupiah(val))}</text>
    `;
  }).join('');

  const bars = months.map((m, i) => {
    const cx = padL + groupW * (i + 0.5);
    const hIn = rawMax > 0 ? Math.max(m.in > 0 ? 4 : 0, (m.in / axisMax) * plotH) : 0;
    const hOut = rawMax > 0 ? Math.max(m.out > 0 ? 4 : 0, (m.out / axisMax) * plotH) : 0;
    const xIn = cx - gap / 2 - barW;
    const xOut = cx + gap / 2;
    const yIn = padT + plotH - hIn;
    const yOut = padT + plotH - hOut;

    return `
      <g>
        <rect x="${xIn.toFixed(1)}" y="${yIn.toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="4" fill="rgb(var(--c-primary))" class="transition-opacity hover:opacity-80">
          <title>${esc(formatMonthLabel(m.ym))} — Pemasukan: +${formatRupiah(m.in)}</title>
        </rect>
        ${m.in > 0 ? `<text x="${(xIn + barW / 2).toFixed(1)}" y="${(yIn - 5).toFixed(1)}" text-anchor="middle" fill="rgb(var(--c-primary))" font-size="9.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(formatCompactRupiah(m.in, false))}</text>` : ''}
        <rect x="${xOut.toFixed(1)}" y="${yOut.toFixed(1)}" width="${barW}" height="${hOut.toFixed(1)}" rx="4" fill="rgb(var(--c-tertiary))" class="transition-opacity hover:opacity-80">
          <title>${esc(formatMonthLabel(m.ym))} — Pengeluaran: -${formatRupiah(m.out)}</title>
        </rect>
        ${m.out > 0 ? `<text x="${(xOut + barW / 2).toFixed(1)}" y="${(yOut - 5).toFixed(1)}" text-anchor="middle" fill="rgb(var(--c-tertiary))" font-size="9.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(formatCompactRupiah(m.out, false))}</text>` : ''}
        <text x="${cx.toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="rgb(var(--c-on-surface))" font-size="11.5" font-weight="600" font-family="Commissioner, sans-serif">${esc(fmtYmShort(m.ym))}</text>
      </g>
    `;
  }).join('');

  return `
    <article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <header class="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div class="flex flex-col gap-0.5">
          <h3 class="font-headline text-title-md text-light-on-surface">Tren Arus Kas Bulanan (${months.length} Bulan Terakhir)</h3>
          <p class="font-body text-body-sm text-light-on-surface-variant">Perkembangan pemasukan dan pengeluaran kas tervalidasi dari waktu ke waktu</p>
        </div>
        <div class="flex items-center gap-gutter-md">
          <span class="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
            <span class="w-3 h-3 rounded-sm inline-block" style="background-color: rgb(var(--c-primary));"></span>
            Pemasukan
          </span>
          <span class="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
            <span class="w-3 h-3 rounded-sm inline-block" style="background-color: rgb(var(--c-tertiary));"></span>
            Pengeluaran
          </span>
        </div>
      </header>
      <div class="w-full overflow-x-auto">
        <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[540px] h-auto select-none" role="img" aria-label="Diagram batang tren arus kas bulanan">
          ${gridLines}
          ${bars}
        </svg>
      </div>
    </article>
  `;
}

function renderPublicChartsSection(periodList) {
  const isPeriod = STATE.publicChartScope === 'periode';
  const activeList = isPeriod ? periodList : STATE.transactions;
  const scopeLabel = isPeriod
    ? (STATE.publicRecapMode === 'mingguan' ? '7 Hari Terakhir' : formatMonthLabel(STATE.publicMonth))
    : 'Semua Periode';

  return `
    <section aria-label="Visualisasi Statistik Kas" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary-container text-light-on-primary-container border border-light-primary/20">
            <span class="material-symbols-outlined text-[20px]">bar_chart</span>
          </span>
          <h2 class="font-headline text-headline-md text-light-on-surface">Visualisasi Statistik Kas</h2>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Tema: ${esc(getActiveTheme().name)}</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        ${renderPublicAccountBarChart(activeList, scopeLabel)}
        ${renderPublicDonutCard(activeList, scopeLabel)}
      </div>

      ${renderPublicMonthlyTrendChart(STATE.transactions)}
    </section>
  `;
}

function setPublicMode(mode) {
  STATE.publicRecapMode = mode;
  render();
}

function setPublicMonth(ym) {
  STATE.publicMonth = ym;
  render();
}

/* ============================================================================
 * VIEW 6: PENGGUNA (ADMIN ONLY)
 * ========================================================================== */

function renderPengguna() {
  if (STATE.user?.role !== 'admin') {
    return renderShell('pengguna', `<div class="p-8 bg-white rounded-md border text-center">Halaman ini khusus Administrator.</div>`);
  }

  const adminCount = STATE.users.filter(u => u.role === 'admin').length;
  const userCount = STATE.users.filter(u => u.role !== 'admin').length;
  const filtered = STATE.users.filter(u => STATE.userRoleFilter === 'all' || u.role === STATE.userRoleFilter);

  const html = `
    <header class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-1">
        <h1 class="font-headline text-headline-lg text-light-on-surface">Manajemen Pengguna</h1>
        <p class="font-body text-body-md text-light-on-surface-variant">
          Atur hak akses Administrator (kelola penuh &amp; validasi) dan User (input transaksi).
        </p>
      </div>
      <button type="button" onclick="openUserModal()" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand">
        <span class="material-symbols-outlined text-[18px]">person_add</span>
        <span class="font-label text-label-lg">Tambah Pengguna</span>
      </button>
    </header>

    <section class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
      <article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col gap-0.5">
          <span class="font-label text-label-md text-light-primary">Level Administrator</span>
          <p class="font-body text-body-sm text-light-on-surface-variant">Akses penuh: validasi transaksi, pengaturan sekolah, ekspor, dan kelola pengguna.</p>
        </div>
        <span class="font-headline text-headline-lg text-light-on-surface tabular-nums shrink-0">${adminCount}</span>
      </article>
      <article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col gap-0.5">
          <span class="font-label text-label-md text-light-secondary">Level User</span>
          <p class="font-body text-body-sm text-light-on-surface-variant">Akses operasional: catat transaksi, unggah nota, dan lihat buku kas.</p>
        </div>
        <span class="font-headline text-headline-lg text-light-on-surface tabular-nums shrink-0">${userCount}</span>
      </article>
    </section>

    <section class="flex flex-col gap-gutter-sm">
      <div class="inline-flex p-1 rounded bg-light-surface-container-lowest border border-light-outline-variant w-fit">
        <button type="button" onclick="setUserFilter('all')" class="px-3 py-1 rounded-sm font-label text-label-md ${STATE.userRoleFilter === 'all' ? 'bg-light-primary-container text-light-on-primary-container' : 'text-light-on-surface-variant'}">Semua (${STATE.users.length})</button>
        <button type="button" onclick="setUserFilter('admin')" class="px-3 py-1 rounded-sm font-label text-label-md ${STATE.userRoleFilter === 'admin' ? 'bg-light-primary-container text-light-on-primary-container' : 'text-light-on-surface-variant'}">Administrator (${adminCount})</button>
        <button type="button" onclick="setUserFilter('user')" class="px-3 py-1 rounded-sm font-label text-label-md ${STATE.userRoleFilter === 'user' ? 'bg-light-primary-container text-light-on-primary-container' : 'text-light-on-surface-variant'}">User (${userCount})</button>
      </div>

      <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-light-surface-container-low border-b border-light-outline-variant">
                <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Nama Pengguna</th>
                <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Email</th>
                <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Level Akses</th>
                <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">Status</th>
                <th class="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-light-outline-variant">
              ${filtered.map(u => `
                <tr class="hover:bg-light-surface-container-low">
                  <td class="px-gutter-md py-3.5 font-body text-body-md text-light-on-surface">${esc(u.nama)}</td>
                  <td class="px-gutter-md py-3.5 font-mono text-mono-sm text-light-on-surface-variant">${esc(u.email)}</td>
                  <td class="px-gutter-md py-3.5">
                    <span class="px-2.5 py-0.5 rounded-full ${u.role === 'admin' ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant'} font-label text-label-sm">
                      ${u.role === 'admin' ? 'Administrator' : 'User'}
                    </span>
                  </td>
                  <td class="px-gutter-md py-3.5">
                    <span class="px-2.5 py-0.5 rounded-full ${u.status === 'Aktif' ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'} font-label text-label-sm">
                      ${esc(u.status)}
                    </span>
                  </td>
                  <td class="px-gutter-md py-3.5 text-right">
                    <button type="button" onclick='openUserModal(${JSON.stringify(u).replace(/'/g, "&#39;")})' class="font-label text-label-md text-light-primary hover:text-emerald-brand">Ubah</button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <div id="user-modal" class="hidden fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true">
      <div class="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-lg">
        <header class="flex items-center justify-between">
          <h2 id="um-title" class="font-headline text-title-md text-light-on-surface">Tambah Pengguna Baru</h2>
          <button type="button" onclick="closeUserModal()" class="w-8 h-8 rounded bg-light-surface-container-low text-light-on-surface inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">close</span></button>
        </header>
        <form onsubmit="saveUserForm(event)" class="flex flex-col gap-gutter-sm">
          <input type="hidden" id="um-id">
          <div class="flex flex-col gap-1">
            <label class="font-label text-label-md">Nama Lengkap</label>
            <input id="um-name" type="text" required class="w-full rounded border-light-outline-variant font-body text-body-md">
          </div>
          <div class="flex flex-col gap-1">
            <label class="font-label text-label-md">Email Sekolah</label>
            <input id="um-email" type="email" required class="w-full rounded border-light-outline-variant font-body text-body-md">
          </div>
          <div class="flex flex-col gap-1">
            <label class="font-label text-label-md">Kata Sandi <span id="um-pass-hint" class="font-body text-body-sm text-light-on-surface-variant">(kosongkan jika tidak diubah)</span></label>
            <input id="um-pass" type="password" class="w-full rounded border-light-outline-variant font-body text-body-md">
          </div>
          <div class="grid grid-cols-2 gap-gutter-sm">
            <div class="flex flex-col gap-1">
              <label class="font-label text-label-md">Level Akses</label>
              <select id="um-role" class="w-full rounded border-light-outline-variant font-body text-body-md">
                <option value="user">User</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
            <div class="flex flex-col gap-1">
              <label class="font-label text-label-md">Status</label>
              <select id="um-status" class="w-full rounded border-light-outline-variant font-body text-body-md">
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
          </div>
          <div class="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
            <button type="button" onclick="closeUserModal()" class="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md">Batal</button>
            <button type="submit" class="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">Simpan Pengguna</button>
          </div>
        </form>
      </div>
    </div>
  `;

  return renderShell('pengguna', html);
}

function setUserFilter(role) {
  STATE.userRoleFilter = role;
  render();
}

function openUserModal(u = null) {
  document.getElementById('um-title').textContent = u ? 'Ubah Data Pengguna' : 'Tambah Pengguna Baru';
  document.getElementById('um-id').value = u ? u.id : '';
  document.getElementById('um-name').value = u ? u.nama : '';
  document.getElementById('um-email').value = u ? u.email : '';
  document.getElementById('um-pass').value = '';
  document.getElementById('um-pass').required = !u;
  document.getElementById('um-pass-hint').classList.toggle('hidden', !u);
  document.getElementById('um-role').value = u ? u.role : 'user';
  document.getElementById('um-status').value = u ? u.status : 'Aktif';
  document.getElementById('user-modal').classList.remove('hidden');
}

function closeUserModal() {
  document.getElementById('user-modal').classList.add('hidden');
}

async function saveUserForm(e) {
  e.preventDefault();
  try {
    const payload = {
      id: document.getElementById('um-id').value,
      nama: document.getElementById('um-name').value.trim(),
      email: document.getElementById('um-email').value.trim(),
      password: document.getElementById('um-pass').value,
      role: document.getElementById('um-role').value,
      status: document.getElementById('um-status').value
    };
    await apiPost('saveUser', { payload });
    closeUserModal();
    showToast('Data pengguna berhasil disimpan.');
    await loadRouteData();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* ============================================================================
 * VIEW 7: PENGATURAN SEKOLAH & MUSHOLLA (ADMIN ONLY)
 * ========================================================================== */

function renderPengaturan() {
  if (STATE.user?.role !== 'admin') {
    return renderShell('pengaturan', `<div class="p-8 bg-white rounded-md border text-center">Halaman ini khusus Administrator.</div>`);
  }

  const s = STATE.settings;
  const html = `
    <header class="flex flex-col gap-1">
      <h1 class="font-headline text-headline-lg text-light-on-surface">Pengaturan Sekolah &amp; Musholla</h1>
      <p class="font-body text-body-md text-light-on-surface-variant">
        Identitas sekolah dan nama penanggung jawab yang tampil pada laporan PDF, Excel, dan Transparansi QR.
      </p>
    </header>

    <form onsubmit="saveSettingsForm(event)" class="flex flex-col gap-gutter-lg max-w-4xl">
      <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-md text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">Identitas Sekolah</h2>

        <div class="flex flex-wrap items-center gap-gutter-md">
          ${renderBrandLogoImg('w-20 h-20')}
          <div class="flex flex-col gap-1">
            <span class="font-label text-label-md text-light-on-surface">Logo Musholla Aktif</span>
            <p class="font-body text-body-sm text-light-on-surface-variant">Menggunakan berkas <span class="font-mono text-mono-sm">${esc(getLogoSrc())}</span> pada seluruh halaman dan kop laporan PDF.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div class="flex flex-col gap-1.5">
            <label for="set-mushola" class="font-label text-label-md">Nama Musholla</label>
            <input id="set-mushola" type="text" value="${esc(s.nama_mushola)}" required class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="set-school" class="font-label text-label-md">Nama Sekolah</label>
            <input id="set-school" type="text" value="${esc(s.nama_sekolah)}" required class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="set-email" class="font-label text-label-md">Email Sekolah / Musholla</label>
          <input id="set-email" type="email" value="${esc(s.email_sekolah)}" class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="set-address" class="font-label text-label-md">Alamat Sekolah</label>
          <textarea id="set-address" rows="2" class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">${esc(s.alamat_sekolah)}</textarea>
        </div>
      </section>

      <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-md text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">Struktur Pengurus &amp; Penandatangan</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div class="flex flex-col gap-1.5">
            <label for="set-kepsek" class="font-label text-label-md">Nama Kepala Sekolah</label>
            <input id="set-kepsek" type="text" value="${esc(s.nama_kepsek)}" class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="set-bend" class="font-label text-label-md">Nama Bendahara Musholla</label>
            <input id="set-bend" type="text" value="${esc(s.nama_bendahara)}" class="w-full rounded border-light-outline-variant font-body text-body-md focus:border-emerald-brand">
          </div>
        </div>
      </section>

            <section class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-light-outline-variant">
          <div>
            <h2 class="font-headline text-title-md text-light-on-surface">Tema Tampilan Aplikasi</h2>
            <p class="font-body text-body-sm text-light-on-surface-variant">Pilih palet warna tampilan aplikasi sesuai keinginan. Klik kartu untuk pratinjau langsung, lalu simpan pengaturan.</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
            Aktif: ${esc(getActiveTheme().name)}
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
          ${Object.values(THEMES).map(t => {
            const active = (STATE.settings.theme || 'emerald') === t.id;
            return `
              <button type="button" onclick="selectTheme('${t.id}')" class="text-left p-3 rounded-md border transition-all flex flex-col gap-2 ${active
                ? 'border-light-primary bg-light-primary-container/35 ring-2 ring-light-primary/30'
                : 'border-light-outline-variant bg-light-surface-container-low hover:border-light-primary/60'}">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5">
                    ${t.swatches.map(hex => `<span class="w-4 h-4 rounded-full border border-black/15 inline-block" style="background-color:${hex};"></span>`).join('')}
                  </div>
                  ${active
                    ? `<span class="inline-flex items-center gap-0.5 text-light-primary font-label text-label-sm"><span class="material-symbols-outlined text-[15px]">check_circle</span>Aktif</span>`
                    : (t.dark ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white font-label text-[10px]">Dark</span>` : '')}
                </div>
                <div class="flex flex-col">
                  <span class="font-label text-label-md text-light-on-surface">${esc(t.name)}</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant">${esc(t.desc)}</span>
                </div>
              </button>`;
          }).join('')}
        </div>
      </section>

      <div class="flex justify-end">
        <button id="btn-save-settings" type="submit" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-emerald-brand font-label text-label-lg">
          <span class="material-symbols-outlined text-[18px]">save</span>
          <span>Simpan Pengaturan</span>
        </button>
      </div>
    </form>
  `;

  return renderShell('pengaturan', html);
}

async function saveSettingsForm(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-save-settings');
  btn.disabled = true;
  try {
    const payload = {
      nama_mushola: document.getElementById('set-mushola').value.trim(),
      nama_sekolah: document.getElementById('set-school').value.trim(),
      email_sekolah: document.getElementById('set-email').value.trim(),
      alamat_sekolah: document.getElementById('set-address').value.trim(),
      nama_kepsek: document.getElementById('set-kepsek').value.trim(),
      nama_bendahara: document.getElementById('set-bend').value.trim(),
      theme: STATE.settings.theme || 'emerald'
    };
    const res = await apiPost('saveSettings', { payload });
    STATE.settings = Object.assign(STATE.settings, res.data || payload);
    applyTheme(STATE.settings.theme);
    showToast('Pengaturan sekolah berhasil diperbarui.');
    render();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

/* ============================================================================
 * MODALS & EXPORTS (EXCEL / PDF / QR)
 * ========================================================================== */

function openQrModal() {
  const modal = document.getElementById('qr-modal');
  const canvas = document.getElementById('qr-modal-canvas');
  document.getElementById('qr-modal-school').textContent = `${STATE.settings.nama_mushola} • ${STATE.settings.nama_sekolah}`;
  document.getElementById('qr-modal-url').textContent = PUBLIC_BASE_URL;
  canvas.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(canvas, { text: PUBLIC_BASE_URL, width: 200, height: 200, colorDark: getActiveTheme().primaryHex, colorLight: '#ffffff' });
  }
  modal.classList.remove('hidden');
}

function closeQrModal() {
  document.getElementById('qr-modal').classList.add('hidden');
}

function copyPublicUrl() {
  navigator.clipboard.writeText(PUBLIC_BASE_URL).then(() => {
    showToast('Tautan transparansi publik berhasil disalin.');
  });
}

function downloadQrImage() {
  const img = document.querySelector('#qr-modal-canvas img') || document.querySelector('#qr-modal-canvas canvas');
  if (!img) return;
  const link = document.createElement('a');
  link.download = 'QR_Transparansi_Musholla_SMPN2_Tumpang.png';
  link.href = img.tagName === 'IMG' ? img.src : img.toDataURL('image/png');
  link.click();
}

function openReceiptModalById(id) {
  const tx = STATE.transactions.find(t => t.id === id);
  if (!tx) return;
  const isIn = String(tx.jenis).toLowerCase() === 'pemasukan';
  document.getElementById('rm-title').textContent = tx.keterangan || tx.kategori;
  document.getElementById('rm-file').textContent = tx.bukti_nama || '-';
  const amtEl = document.getElementById('rm-amount');
  amtEl.textContent = `${isIn ? '+' : '-'}${formatRupiah(tx.nominal)}`;
  amtEl.className = `font-label text-label-lg tabular-nums ${isIn ? 'text-success' : 'text-light-error'}`;
  document.getElementById('rm-drive-link').href = tx.bukti_url || '#';

  const box = document.getElementById('rm-preview-box');
  if (!tx.bukti_url) {
    box.innerHTML = `<span class="font-body text-body-sm text-light-outline">Tidak ada lampiran</span>`;
  } else if (String(tx.bukti_nama).toLowerCase().endsWith('.pdf')) {
    box.innerHTML = `<div class="flex flex-col items-center gap-2 py-6"><span class="material-symbols-outlined text-[48px] text-light-error">picture_as_pdf</span><span class="font-label text-label-md">${esc(tx.bukti_nama)}</span></div>`;
  } else {
    box.innerHTML = `<img src="${esc(tx.bukti_url)}" alt="Bukti Kwitansi" class="w-full max-h-80 object-contain rounded">`;
  }
  document.getElementById('receipt-modal').classList.remove('hidden');
}

function closeReceiptModal() {
  document.getElementById('receipt-modal').classList.add('hidden');
}

function toSortableDateKey(val) {
  const s = String(val || '').trim().slice(0, 10);
  const dmy = s.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return s;
}

function sortTransactionsOldestFirst(list) {
  return [...list].sort((a, b) => {
    const cmp = toSortableDateKey(a.tanggal).localeCompare(toSortableDateKey(b.tanggal));
    if (cmp !== 0) return cmp;
    return String(a.created_at || a.id || '').localeCompare(String(b.created_at || b.id || ''));
  });
}

function exportToExcel(isPublic) {
  const rawList = isPublic ? getPublicFilteredTx() : getFilteredLedgerTransactions();
  const list = sortTransactionsOldestFirst(rawList);
  if (!list.length) {
    showToast('Tidak ada data untuk diekspor.', 'error');
    return;
  }
  const totals = calculateTotalsFromList(list);
  const rows = list.map((tx, idx) => ({
    No: idx + 1,
    Tanggal: tx.tanggal,
    Jenis: tx.jenis,
    'Akun Kas': tx.akun_kas,
    Kategori: tx.kategori,
    Keterangan: tx.keterangan,
    'Nominal (Rp)': Number(tx.nominal) || 0,
    Status: tx.status,
    'Link Bukti': tx.bukti_url || '-'
  }));

  rows.push({});
  rows.push({ Keterangan: 'TOTAL PEMASUKAN (PERIODE TERFILTER)', 'Nominal (Rp)': totals.totalPemasukan });
  rows.push({ Keterangan: 'TOTAL PENGELUARAN (PERIODE TERFILTER)', 'Nominal (Rp)': totals.totalPengeluaran });
  rows.push({ Keterangan: 'TOTAL SALDO / SELISIH (PERIODE TERFILTER)', 'Nominal (Rp)': totals.totalSaldo });
  rows.push({ Keterangan: 'TOTAL SALDO KUMULATIF KAS MUSHOLLA', 'Nominal (Rp)': Number(STATE.summary.totalSaldo) || totals.totalSaldo });

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Laporan Kas Musholla');
  XLSX.writeFile(wb, `Laporan_Keuangan_Musholla_SMPN2_Tumpang_${getLocalToday()}.xlsx`);
  showToast('File Excel berhasil diunduh.');
}

function loadLogoAsPngDataUrl(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 128;
        canvas.height = img.naturalHeight || 128;
        canvas.getContext('2d').drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch (e) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function exportToPdf(isPublic) {
  const rawList = isPublic ? getPublicFilteredTx() : getFilteredLedgerTransactions();
  const list = sortTransactionsOldestFirst(rawList);
  if (!list.length) {
    showToast('Tidak ada data untuk diekspor.', 'error');
    return;
  }
  const totals = calculateTotalsFromList(list);
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('p', 'mm', 'a4');
  const s = STATE.settings;

  const logoPng = await loadLogoAsPngDataUrl(getLogoSrc());
  let textX = 14;
  if (logoPng) {
    doc.addImage(logoPng, 'PNG', 14, 11, 18, 18);
    textX = 36;
  }

  const [pr, pg, pb] = getActiveTheme().primaryRgb;
  doc.setTextColor(pr, pg, pb);
  doc.setFontSize(13);
  doc.setFont(undefined, 'bold');
  doc.text(`LAPORAN KEUANGAN ${s.nama_mushola.toUpperCase()}`, textX, 15);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.setFont(undefined, 'bold');
  doc.text(String(s.nama_sekolah || ''), textX, 21);

  doc.setTextColor(71, 85, 105);
  doc.setFontSize(9);
  doc.setFont(undefined, 'normal');
  const addrLines = doc.splitTextToSize(String(s.alamat_sekolah || ''), 196 - textX);
  doc.text(addrLines, textX, 26);

  const lineY = Math.max(32, 26 + addrLines.length * 4.2 + 2);
  doc.setDrawColor(pr, pg, pb);
  doc.setLineWidth(0.5);
  doc.line(14, lineY, 196, lineY);

  doc.setFontSize(8.5);
  doc.setTextColor(100);
  doc.text('Catatan: Rekening Kas Musholla terpisah penuh dari Dana BOS Sekolah', 14, lineY + 5);

  doc.setTextColor(15);
  doc.setFontSize(9);
  doc.setFont(undefined, 'bold');
  doc.text(
    `Total Saldo: ${formatRupiah(STATE.summary.totalSaldo ?? totals.totalSaldo)}  |  Total Pemasukan: +${formatRupiah(totals.totalPemasukan)}  |  Total Pengeluaran: -${formatRupiah(totals.totalPengeluaran)}`,
    14,
    lineY + 11
  );

  const body = list.map((tx, idx) => [
    idx + 1,
    formatTanggalId(tx.tanggal),
    tx.keterangan || tx.kategori,
    tx.akun_kas,
    tx.jenis,
    formatRupiah(tx.nominal),
    tx.status
  ]);

  body.push([
    { content: 'Total Saldo Kumulatif Kas Musholla', colSpan: 5, styles: { fontStyle: 'bold', fillColor: [209, 250, 229], textColor: [0, 56, 37] } },
    { content: formatRupiah(STATE.summary.totalSaldo ?? totals.totalSaldo), colSpan: 2, styles: { fontStyle: 'bold', fillColor: [209, 250, 229], textColor: [0, 56, 37] } }
  ]);
  body.push([
    { content: 'Ringkasan Periode Ini', colSpan: 4, styles: { fontStyle: 'bold', fillColor: [241, 245, 249] } },
    { content: 'Masuk', styles: { fontStyle: 'bold', fillColor: [241, 245, 249] } },
    { content: `+${formatRupiah(totals.totalPemasukan)}`, styles: { fontStyle: 'bold', textColor: [4, 120, 87], fillColor: [241, 245, 249] } },
    { content: '', styles: { fillColor: [241, 245, 249] } }
  ]);
  body.push([
    { content: '', colSpan: 4, styles: { fillColor: [241, 245, 249] } },
    { content: 'Keluar', styles: { fontStyle: 'bold', fillColor: [241, 245, 249] } },
    { content: `-${formatRupiah(totals.totalPengeluaran)}`, styles: { fontStyle: 'bold', textColor: [186, 26, 26], fillColor: [241, 245, 249] } },
    { content: '', styles: { fillColor: [241, 245, 249] } }
  ]);

  doc.autoTable({
    startY: lineY + 15,
    head: [['No', 'Tanggal', 'Uraian', 'Akun Kas', 'Jenis', 'Nominal', 'Status']],
    body,
    styles: { fontSize: 8 },
    headStyles: { fillColor: getActiveTheme().primaryRgb }
  });

  const finalY = (doc.lastAutoTable?.finalY || 100) + 14;
  doc.setFontSize(9);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(20);
  doc.text('Mengetahui,', 14, finalY);
  doc.text('Kepala Sekolah', 14, finalY + 5);
  doc.text(s.nama_kepsek || '-', 14, finalY + 22);

  doc.text('Bendahara Musholla', 135, finalY + 5);
  doc.text(s.nama_bendahara || '-', 135, finalY + 22);

  doc.save(`Laporan_Keuangan_Musholla_SMPN2_Tumpang_${getLocalToday()}.pdf`);
  showToast('File PDF berhasil diunduh.');
}

/* ============================================================================
 * RENDER ROOT
 * ========================================================================== */

function render() {
  const app = document.getElementById('app');
  const route = getRoute();

  if (route === 'login') app.innerHTML = renderLogin();
  else if (route === 'transparansi') app.innerHTML = renderTransparansi();
  else if (route === 'buku-kas') app.innerHTML = renderBukuKas();
  else if (route === 'catat-transaksi') app.innerHTML = renderCatatTransaksi();
  else if (route === 'pengguna') app.innerHTML = renderPengguna();
  else if (route === 'pengaturan') app.innerHTML = renderPengaturan();
  else app.innerHTML = renderDashboard();
}

// Boot
applyTheme(STATE.settings.theme);
loadRouteData();
