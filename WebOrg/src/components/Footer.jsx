import ChatBot from "./ChatBot";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 text-center py-6 mt-10">
      <p>© {new Date().getFullYear()} Universitas Klabat — Organisasi Mahasiswa</p>
      <ChatBot />
    </footer>
    
  );
}