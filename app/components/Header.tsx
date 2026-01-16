import { Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 text-white shadow-md bg-[#691b31]">
      <h1 className="text-2xl font-bold tracking-wide">
        UNIBEN <span className="font-light">Market</span>
      </h1>
      <button className="p-2 rounded-full hover:bg-white/10 active:bg-white/20">
        <Search className="w-6 h-6" />
      </button>
    </header>
  );
}
