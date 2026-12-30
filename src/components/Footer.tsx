import { Link } from 'react-router-dom';
import { CONTACT_CONFIG } from '../config/contact';
import SoundWave from './SoundWave';

export default function Footer() {
  return (
    <footer className="bg-[#07070A] border-t border-[#262636] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#262636]">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display font-bold text-xl tracking-wider text-[#F8FAFC]">
              {CONTACT_CONFIG.platformName}
            </div>
            <p className="font-serif italic text-xl text-[#C4B5FD]">
              "Learn Music. Share Knowledge. Create Your Sound."
            </p>
            <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed">
              Platform edukasi musik, pembelajaran gitar, teori musik, dan ruang konsultasi oleh{' '}
              {CONTACT_CONFIG.ownerName}.
            </p>
            <div className="pt-2">
              <SoundWave />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li><Link to="/" className="hover:text-[#F8FAFC] transition-colors">Home</Link></li>
              <li><Link to="/learn" className="hover:text-[#F8FAFC] transition-colors">Learn Music</Link></li>
              <li><Link to="/library" className="hover:text-[#F8FAFC] transition-colors">Music Library</Link></li>
              <li><Link to="/tools" className="hover:text-[#F8FAFC] transition-colors">Interactive Tools</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#8B5CF6] font-semibold">
              Connect &amp; Discuss
            </h4>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li><Link to="/ask" className="hover:text-[#F8FAFC] transition-colors">Ask Devano</Link></li>
              <li><Link to="/consultation" className="hover:text-[#F8FAFC] transition-colors">Music Consultation</Link></li>
              <li><Link to="/about" className="hover:text-[#F8FAFC] transition-colors">About Me</Link></li>
              <li><Link to="/contact" className="hover:text-[#F8FAFC] transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div>
            Copyright &copy; 2026 {CONTACT_CONFIG.ownerName}. All Rights Reserved.
          </div>
          <div className="uppercase tracking-[0.18em] text-[10px] text-[#C4B5FD]">
            LEARN MUSIC. SHARE KNOWLEDGE. GROW TOGETHER.
          </div>
        </div>
      </div>
    </footer>
  );
}
