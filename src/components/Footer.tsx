export default function Footer() {
  return (
    <footer className="bg-slate-900 p-8 text-center text-sm text-slate-300">
      <p className="mb-3 text-lg font-bold text-white">TripGenie AI</p>
      <div className="flex justify-center gap-6">
        <a href="https://github.com/Vruttant7043/tripgenie-ai" className="hover:text-white">GitHub</a>
        <a href="mailto:you@example.com" className="hover:text-white">Contact</a>
      </div>
    </footer>
  );
}