import { Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 items-center">
          
          <div className="text-center md:text-left">
            <a href="#" className="inline-block mb-4 filter brightness-0 invert transition-transform hover:scale-105">
              <img src="/logo-01.svg" alt="Impact Edge Logo" className="h-10 w-auto mx-auto md:mx-0" />
            </a>
            <p className="text-gray-400 text-sm">Where brands become powerful</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[0.95rem] font-medium">
            <a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a>
            <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">Reviews</a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex justify-center md:justify-end gap-4">
            <a 
              href="https://www.instagram.com/impact_edge_marketing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-accent-indigo hover:text-white transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a 
              href="https://www.facebook.com/share/188NgWm5yH/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-accent-indigo hover:text-white transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a 
              href="mailto:hello@impactedge.pk" 
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-accent-indigo hover:text-white transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {year} Impact Edge. Made with ❤️ in Pakistan
          </p>
          <div className="flex gap-6 text-xs font-bold tracking-wider text-gray-500 uppercase">
            <span>150% Growth</span>
            <span>30+ Clients</span>
            <span>500+ Projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
