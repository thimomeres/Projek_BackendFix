import ChatBot from "./ChatBot";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-gradient-to-t from-slate-950 via-slate-900 to-slate-900/80 text-white border-t border-blue-500/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* BRANDING */}
          <div>
            <h3 className="text-xl font-black text-white mb-2">
              Universitas Klabat
            </h3>
            <p className="text-white/70 text-sm mb-4">
              Platform manajemen organisasi mahasiswa untuk pengembangan diri
              dan komunitas.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/40 rounded-lg flex items-center justify-center transition-all duration-300"
              >
                <span>f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/40 rounded-lg flex items-center justify-center transition-all duration-300"
              >
                <span>in</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/40 rounded-lg flex items-center justify-center transition-all duration-300"
              >
                <span>ig</span>
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-bold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>
                <a
                  href="/"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#organisations"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  Organisasi
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  Admin
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* INFO */}
          <div>
            <h4 className="font-bold text-white mb-4">Informasi</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>📧 info@uniklabat.ac.id</li>
              <li>📱 +62 431 8811291</li>
              <li>📍 Manado, Indonesia</li>
              <li className="text-xs mt-4 text-white/50">
                Jl. R.E. Martadinata No. 47
              </li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mb-8" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm text-center sm:text-left">
            © {currentYear} Universitas Klabat — Organisasi Mahasiswa. All
            rights reserved.
          </p>

          <div className="flex gap-4 text-white/60 text-xs">
            <a href="#" className="hover:text-white/90 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-white/90 transition-colors">
              Terms of Service
            </a>
            <span>•</span>
            <a href="#" className="hover:text-white/90 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* CHATBOT */}
      <div className="relative z-10">
        <ChatBot />
      </div>

      {/* BOTTOM GLOW EFFECT */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
    </footer>
  );
}
