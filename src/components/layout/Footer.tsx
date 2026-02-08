export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-zinc-900 text-zinc-500">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
            <span className="text-zinc-300 font-bold tracking-tight">SMB.</span>
            <p className="text-sm mt-2">
              &copy; {new Date().getFullYear()} Sri Manikanta Battu.
            </p>
        </div>
        
        <div className="text-sm font-mono text-center md:text-right">
            <p>Designed with curiosity.</p>
            <p className="opacity-50">Built in Next.js & Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
