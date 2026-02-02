import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'id' | 'su' | 'jv';

interface TranslationEntry {
  en: string;
  id: string;
  su?: string;
  jv?: string;
}

interface Translations {
  [key: string]: TranslationEntry;
}

const translations: Translations = {
  // Navigation
  home: { en: 'Home', id: 'Beranda', su: 'Imah', jv: 'Ngarep' },
  dashboard: { en: 'Dashboard', id: 'Dasbor', su: 'Dasbor', jv: 'Dasbor' },
  analytics: { en: 'Analytics', id: 'Analitik', su: 'Analitik', jv: 'Analitik' },
  health: { en: 'Health & Maintenance', id: 'Kesehatan & Pemeliharaan', su: 'Kaséhatan & Pamélékra', jv: 'Kaséhatan & Pamelékra' },
  tokens: { en: 'Energy Credits', id: 'Kredit Energi', su: 'Kridit Énergi', jv: 'Kridhit Énergi' },
  community: { en: 'Community', id: 'Komunitas', su: 'Paguyuban', jv: 'Paguyuban' },
  settings: { en: 'Settings', id: 'Pengaturan', su: 'Setélan', jv: 'Setèlan' },
  adminPanel: { en: 'Admin Panel', id: 'Panel Admin', su: 'Panel Admin', jv: 'Panel Admin' },
  technicianPanel: { en: 'Technician Panel', id: 'Panel Teknisi', su: 'Panel Tukang', jv: 'Panel Tukang' },
  applications: { en: 'Applications', id: 'Aplikasi', su: 'Aplikasi', jv: 'Aplikasi' },
  registry: { en: 'User Registry', id: 'Registrasi Pengguna', su: 'Régristasi Pamaké', jv: 'Régristrasi Pangguna' },
  budget: { en: 'Budget & Finance', id: 'Anggaran & Keuangan', su: 'Anggaran & Kaungan', jv: 'Anggaran & Kaungan' },
  
  // Hero
  tagline: { 
    en: 'Empowering Solar Transparency with Smart Insights', 
    id: 'Memberdayakan Transparansi Solar dengan Wawasan Cerdas',
    su: 'Mémberdayakeun Transparansi Solar kalayan Wawasan Cerdas',
    jv: 'Nyengkuyung Transparansi Solar kanthi Wawasan Cerdhas'
  },
  getStarted: { en: 'Get Started', id: 'Mulai Sekarang', su: 'Mimitian Ayeuna', jv: 'Wiwiti Saiki' },
  
  // Metrics
  currentOutput: { en: 'Current Output', id: 'Output Saat Ini', su: 'Kaluaran Ayeuna', jv: 'Kaluaran Saiki' },
  dailyGeneration: { en: 'Daily Generation', id: 'Generasi Harian', su: 'Hasil Poéan', jv: 'Hasil Sakopo' },
  monthlyGeneration: { en: 'Monthly Generation', id: 'Generasi Bulanan', su: 'Hasil Bulanan', jv: 'Hasil Sabulan' },
  co2Offset: { en: 'CO₂ Offset', id: 'Pengurangan CO₂', su: 'Pangurangan CO₂', jv: 'Pangurangan CO₂' },
  tokenBalance: { en: 'Token Balance', id: 'Saldo Token', su: 'Saldo Token', jv: 'Saldo Token' },
  savings: { en: 'Estimated Savings', id: 'Perkiraan Penghematan', su: 'Perkiraan Tabungan', jv: 'Perkiraan Tabungan' },
  
  // Actions
  login: { en: 'Login', id: 'Masuk', su: 'Asup', jv: 'Mlebu' },
  signup: { en: 'Sign Up', id: 'Daftar', su: 'Daptar', jv: 'Ndhaftar' },
  logout: { en: 'Logout', id: 'Keluar', su: 'Kaluar', jv: 'Metu' },
  viewReport: { en: 'View Report', id: 'Lihat Laporan', su: 'Témbongkeun Laporan', jv: 'Deleng Laporan' },
  addPanel: { en: 'Add Panel', id: 'Tambah Panel', su: 'Nambahkeun Panel', jv: 'Nambah Panel' },
  forecast: { en: 'Forecast Output', id: 'Prakiraan Output', su: 'Prakiraan Kaluaran', jv: 'Prakiraan Kaluaran' },
  shareEnergy: { en: 'Share Energy', id: 'Bagikan Energi', su: 'Bagikeun Énergi', jv: 'Bagi Énergi' },
  redeemCredits: { en: 'Redeem Credits', id: 'Tukar Kredit', su: 'Tuker Kridit', jv: 'Tuker Kridhit' },
  save: { en: 'Save', id: 'Simpan', su: 'Simpen', jv: 'Simpen' },
  cancel: { en: 'Cancel', id: 'Batal', su: 'Batal', jv: 'Batal' },
  submit: { en: 'Submit', id: 'Kirim', su: 'Kirim', jv: 'Kirim' },
  delete: { en: 'Delete', id: 'Hapus', su: 'Hapus', jv: 'Busak' },
  edit: { en: 'Edit', id: 'Ubah', su: 'Édit', jv: 'Besut' },
  
  // Status
  good: { en: 'Good', id: 'Baik', su: 'Hadé', jv: 'Apik' },
  warning: { en: 'Warning', id: 'Peringatan', su: 'Pépéringatan', jv: 'Pépéringatan' },
  critical: { en: 'Critical', id: 'Kritis', su: 'Kritis', jv: 'Kritis' },
  active: { en: 'Active', id: 'Aktif', su: 'Aktip', jv: 'Aktif' },
  inactive: { en: 'Inactive', id: 'Nonaktif', su: 'Teu Aktip', jv: 'Ora Aktif' },
  pending: { en: 'Pending', id: 'Tertunda', su: 'Ditunda', jv: 'Ditunda' },
  completed: { en: 'Completed', id: 'Selesai', su: 'Réngsé', jv: 'Rampung' },
  
  // Form Fields
  email: { en: 'Email', id: 'Email', su: 'Surélék', jv: 'Surél' },
  password: { en: 'Password', id: 'Kata Sandi', su: 'Kecap Sandi', jv: 'Tembung Sandhi' },
  name: { en: 'Name', id: 'Nama', su: 'Ngaran', jv: 'Nami' },
  role: { en: 'Role', id: 'Peran', su: 'Peran', jv: 'Paran' },
  organization: { en: 'Organization', id: 'Organisasi', su: 'Organisasi', jv: 'Organisasi' },
  confirmPassword: { en: 'Confirm Password', id: 'Konfirmasi Kata Sandi', su: 'Konpirmasi Kecap Sandi', jv: 'Pasthèk Tembung Sandhi' },
  forgotPassword: { en: 'Forgot Password?', id: 'Lupa Kata Sandi?', su: 'Hilap Kecap Sandi?', jv: 'Lali Tembung Sandhi?' },
  
  // Roles
  school: { en: 'School', id: 'Sekolah', su: 'Sakola', jv: 'Sekolah' },
  sme: { en: 'Small Business', id: 'Usaha Kecil', su: 'Usaha Leutik', jv: 'Usaha Alit' },
  government: { en: 'Government', id: 'Pemerintah', su: 'Pamarentah', jv: 'Pamrintah' },
  technician: { en: 'Technician', id: 'Teknisi', su: 'Tukang', jv: 'Tukang' },
  
  // Other
  createdBy: { en: 'Created by', id: 'Dibuat oleh', su: 'Dijieun ku', jv: 'Digawe déning' },
  notifications: { en: 'Notifications', id: 'Notifikasi', su: 'Notifikasi', jv: 'Notifikasi' },
  profile: { en: 'Profile', id: 'Profil', su: 'Propil', jv: 'Profil' },
  language: { en: 'Language', id: 'Bahasa', su: 'Basa', jv: 'Basa' },
  theme: { en: 'Theme', id: 'Tema', su: 'Téma', jv: 'Téma' },
  lightMode: { en: 'Light Mode', id: 'Mode Terang', su: 'Mode Caahya', jv: 'Mode Padhang' },
  darkMode: { en: 'Dark Mode', id: 'Mode Gelap', su: 'Mode Poék', jv: 'Mode Peteng' },
  system: { en: 'System', id: 'Sistem', su: 'Sistim', jv: 'Sistem' },
  
  // Dashboard
  welcome: { en: 'Welcome back', id: 'Selamat datang kembali', su: 'Wilujeng sumping deui', jv: 'Sugeng rawuh malih' },
  liveOutput: { en: 'Live Current Output', id: 'Output Saat Ini', su: 'Kaluaran Langsung Ayeuna', jv: 'Kaluaran Langsung Saiki' },
  co2Saved: { en: 'CO₂ Saved', id: 'CO₂ yang Dihemat', su: 'CO₂ nu Disimpen', jv: 'CO₂ sing Disimpen' },
  monthlyCredits: { en: 'Monthly Credits', id: 'Kredit Bulanan', su: 'Kridit Bulanan', jv: 'Kridhit Bulanan' },
  aiForecast: { en: 'AI Tomorrow\'s Forecast', id: 'Prakiraan AI Besok', su: 'Prakiraan AI Énjing', jv: 'Prakiraan AI Sesuk' },
  
  // Analytics
  forecastVsActual: { en: 'Forecast vs Actual', id: 'Prakiraan vs Aktual', su: 'Prakiraan vs Aktual', jv: 'Prakiraan vs Aktual' },
  yieldTrends: { en: 'Yield Trends', id: 'Tren Produksi', su: 'Tren Hasil', jv: 'Tren Hasil' },
  panelPerformance: { en: 'Panel Performance', id: 'Performa Panel', su: 'Performa Panel', jv: 'Performa Panel' },
  optimizationTips: { en: 'Optimization Tips', id: 'Tips Optimasi', su: 'Tips Optimalisasi', jv: 'Tips Optimalisasi' },
  forecastAccuracy: { en: 'Forecast Accuracy', id: 'Akurasi Prakiraan', su: 'Akurasi Prakiraan', jv: 'Akurasi Prakiraan' },
  expectedTomorrow: { en: 'Expected Tomorrow', id: 'Perkiraan Besok', su: 'Prakiraan Énjing', jv: 'Prakiraan Sesuk' },
  projection: { en: '14-Day Projection', id: 'Proyeksi 14 Hari', su: 'Proyeksi 14 Poé', jv: 'Proyeksi 14 Dina' },
  
  // Health & Maintenance
  systemHealth: { en: 'System Health Overview', id: 'Gambaran Kesehatan Sistem', su: 'Gambaran Kaséhatan Sistim', jv: 'Gambaran Kaséhatan Sistem' },
  maintenanceTickets: { en: 'Maintenance Tickets', id: 'Tiket Pemeliharaan', su: 'Tikét Pamélékra', jv: 'Tikét Pamelékra' },
  createTicket: { en: 'Create Ticket', id: 'Buat Tiket', su: 'Jieun Tikét', jv: 'Gawe Tikét' },
  ticketTitle: { en: 'Ticket Title', id: 'Judul Tiket', su: 'Judul Tikét', jv: 'Judhul Tikét' },
  description: { en: 'Description', id: 'Deskripsi', su: 'Déskripsi', jv: 'Deskripsi' },
  priority: { en: 'Priority', id: 'Prioritas', su: 'Prioritas', jv: 'Prioritas' },
  status: { en: 'Status', id: 'Status', su: 'Status', jv: 'Status' },
  assignedTo: { en: 'Assigned To', id: 'Ditugaskan Kepada', su: 'Diténtukeun Ka', jv: 'Ditetèkaké Marang' },
  
  // Community
  communityStats: { en: 'Community Statistics', id: 'Statistik Komunitas', su: 'Statistik Paguyuban', jv: 'Statistik Paguyuban' },
  leaderboard: { en: 'Leaderboard', id: 'Papan Peringkat', su: 'Papan Péperingkat', jv: 'Papan Péringkat' },
  tutorials: { en: 'Educational Resources', id: 'Sumber Daya Edukasi', su: 'Sumber Daya Édukasi', jv: 'Sumber Daya Édukasi' },
  totalMembers: { en: 'Total Members', id: 'Jumlah Anggota', su: 'Jumlah Anggota', jv: 'Cacah Anggota' },
  totalInstallations: { en: 'Total Installations', id: 'Total Instalasi', su: 'Total Instalasi', jv: 'Total Instalasi' },
  totalEnergyGenerated: { en: 'Total Energy Generated', id: 'Total Energi Dihasilkan', su: 'Total Énergi Dihasilkeun', jv: 'Total Énergi Dihasilake' },
  co2SavedKG: { en: 'CO₂ Saved (kg)', id: 'CO₂ Dihemat (kg)', su: 'CO₂ Disimpen (kg)', jv: 'CO₂ Disimpen (kg)' },
  
  // Settings
  accountSettings: { en: 'Account Settings', id: 'Pengaturan Akun', su: 'Setélan Akun', jv: 'Setèlan Akun' },
  security: { en: 'Security', id: 'Keamanan', su: 'Kaamanan', jv: 'Kaamanan' },
  notificationsSettings: { en: 'Notifications', id: 'Notifikasi', su: 'Notifikasi', jv: 'Notifikasi' },
  preferences: { en: 'Preferences', id: 'Preferensi', su: 'Préferénsi', jv: 'Préferénsi' },
  changePassword: { en: 'Change Password', id: 'Ubah Kata Sandi', su: 'Robah Kecap Sandi', jv: 'Ganti Tembung Sandhi' },
  currentPassword: { en: 'Current Password', id: 'Kata Sandi Saat Ini', su: 'Kecap Sandi Ayeuna', jv: 'Tembung Sandhi Saiki' },
  newPassword: { en: 'New Password', id: 'Kata Sandi Baru', su: 'Kecap Sandi Anyar', jv: 'Tembung Sandhi Anyar' },
  
  // Error Messages
  invalidCredentials: { en: 'Invalid email or password', id: 'Email atau kata sandi tidak valid', su: 'Surélék atawa kecap sandi teu sah', jv: 'Surél utawa tembung sandhi ora sah' },
  emailRequired: { en: 'Email is required', id: 'Email wajib diisi', su: 'Surélék kedah diisi', jv: 'Surél kudu diisi' },
  passwordRequired: { en: 'Password is required', id: 'Kata sandi wajib diisi', su: 'Kecap sandi kedah diisi', jv: 'Tembung sandhi kudu diisi' },
  nameRequired: { en: 'Name is required', id: 'Nama wajib diisi', su: 'Ngaran kedah diisi', jv: 'Nami kudu diisi' },
  
  // Success Messages
  loginSuccess: { en: 'Login successful', id: 'Login berhasil', su: 'Asup ka hasil', jv: 'Mlebu suksés' },
  logoutSuccess: { en: 'You have been logged out', id: 'Anda telah keluar', su: 'Anjeun geus kaluar', jv: 'Panjenengan sampun metu' },
  
  // Months
  january: { en: 'January', id: 'Januari', su: 'Januari', jv: 'Januari' },
  february: { en: 'February', id: 'Februari', su: 'Pébruari', jv: 'Februari' },
  march: { en: 'March', id: 'Maret', su: 'Maret', jv: 'Maret' },
  april: { en: 'April', id: 'April', su: 'April', jv: 'April' },
  may: { en: 'May', id: 'Mei', su: 'Méi', jv: 'Mei' },
  june: { en: 'June', id: 'Juni', su: 'Juni', jv: 'Juni' },
  july: { en: 'July', id: 'Juli', su: 'Juli', jv: 'Juli' },
  august: { en: 'August', id: 'Agustus', su: 'Agustus', jv: 'Agustus' },
  september: { en: 'September', id: 'September', su: 'Séptémber', jv: 'September' },
  october: { en: 'October', id: 'Oktober', su: 'Oktober', jv: 'Oktober' },
  november: { en: 'November', id: 'November', su: 'Novémber', jv: 'November' },
  december: { en: 'December', id: 'Desember', su: 'Désémber', jv: 'Desember' },
};

// Function to translate text using our backend API
const translateText = async (text: string, from: string, to: string): Promise<string> => {
  try {
    // If translating to the same language, return original text
    if (from === to) {
      return text;
    }
    
    // For English, just return the translation from our dictionary
    if (to === 'en') {
      // Find the key for this text
      const key = Object.keys(translations).find(k => {
        const entry = translations[k];
        return entry && entry[from as keyof TranslationEntry] === text;
      });
      
      if (key) {
        const entry = translations[key];
        if (entry && entry.en) {
          return entry.en;
        }
      }
      return text;
    }
    
    // For other languages, check if we have static translations
    if (['id', 'su', 'jv'].includes(to)) {
      // Find the key for this text
      const key = Object.keys(translations).find(k => {
        const entry = translations[k];
        return entry && entry[from as keyof TranslationEntry] === text;
      });
      
      if (key) {
        const translationEntry = translations[key];
        if (translationEntry) {
          const translation = translationEntry[to as keyof TranslationEntry];
          if (translation) {
            return translation;
          }
        }
      }
    }
    
    // For dynamic translations, call our backend API
    const supportedPairs = [
      'id-su', 'su-id', 
      'id-jv', 'jv-id'
    ];
    
    const langPair = `${from}-${to}`;
    if (supportedPairs.includes(langPair)) {
      const response = await fetch('http://localhost:5000/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          from,
          to
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.translation;
      }
    }
    
    // Fallback to static translation or original text
    return text;
  } catch (error) {
    console.error('Translation error:', error);
    return text; // Return original text if translation fails
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translate: (text: string, from: string, to: string) => Promise<string>;
  isLoading: boolean;
  error: string | null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedLanguage = localStorage.getItem('powertrack_language') as Language | null;
    if (storedLanguage && ['en', 'id', 'su', 'jv'].includes(storedLanguage)) {
      setLanguageState(storedLanguage);
    }
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setIsLoading(true);
    setError(null);
    
    try {
      setLanguageState(newLanguage);
      localStorage.setItem('powertrack_language', newLanguage);
    } catch (err) {
      setError('Failed to change language. Please try again.');
      console.error('Language change error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const t = (key: string): string => {
    // Fallback to English if translation is missing
    const translationEntry = translations[key];
    if (translationEntry) {
      return translationEntry[language] || translationEntry.en || key;
    }
    return key;
  };

  const translate = async (text: string, from: string, to: string): Promise<string> => {
    return await translateText(text, from, to);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translate, isLoading, error }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};