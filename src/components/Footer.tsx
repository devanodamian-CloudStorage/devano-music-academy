import { Link } from 'react-router-dom';
import SoundWave from './SoundWave';

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-[#242424] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#242424]">
          <div className="md:col-span-5 space-y-4">
            <div className="font-condensed text-3xl tracking-wider text-[#F4F1EA]">
              DEVANO MUSIC ACADEMY
            </div>
            <p className="font-serif italic text-xl text-[#D8C9AA]">
              "Music is not only played. It is understood."
            </p>
            <p className="text-sm text-[#A1A1AA] max-w-md leading-relaxed">
              Created and Developed by Devano Damian Herdy. Platform edukasi gitar, teori musik, dan
              dokumentasi perjalanan musisi independen.
            </p>
            <div className="pt-2">
              <SoundWave />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D97745] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><Link to="/" className="hover:text-[#F4F1EA] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#F4F1EA] transition-colors">About Devano</Link></li>
              <li><Link to="/journey" className="hover:text-[#F4F1EA] transition-colors">Musical Journey</Link></li>
              <li><Link to="/journal" className="hover:text-[#F4F1EA] transition-colors">Music Journal</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D97745] font-semibold">
              Academy & Tools
            </h4>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              <li><Link to="/guitar-academy" className="hover:text-[#F4F1EA] transition-colors">Guitar Learning Center</Link></li>
              <li><Link to="/music-theory" className="hover:text-[#F4F1EA] transition-colors">Music Theory Academy</Link></li>
              <li><Link to="/tools" className="hover:text-[#F4F1EA] transition-colors">Interactive Music Tools</Link></li>
              <li><Link to="/contact" className="hover:text-[#F4F1EA] transition-colors">Contact & Collaboration</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <div>Copyright &copy; 2026 Devano Damian Herdy. All Rights Reserved.</div>
          <div className="uppercase tracking-[0.2em] text-[10px] text-[#D8C9AA]">
            SMK Telkom Malang &bull; X TKJ 2
          </div>
        </div>
      </div>
    </footer>
  );
}
