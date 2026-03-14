// import React from "react";
// import { assets } from "../assets/assets";

// const Footer = () => {
//   return (
//     <div className="px-4 md:px-0 md:mx-10">
//       {/* Parent container */}
//       <div className="flex flex-col sm:flex-row justify-between gap-10 sm:gap-14 my-10 mt-20 sm:mt-40 text-sm">

//         {/* ------------ Left Section ------------ */}
//         <div className="text-center sm:text-left">
//           <img className="mb-5 w-40 mx-auto sm:mx-0" src={assets.logo} alt="Ayursutra logo" />
//           <p className="w-full md:w-2/3 text-gray-600 leading-6 mx-auto sm:mx-0">
//             Panchkarma is an ancient Ayurvedic practice designed to cleanse the body and rejuvenate the mind.
//             It has been used for centuries as a natural method to restore balance and vitality.
//             Through specialized therapies, it removes toxins and strengthens overall well-being.
//             Panchkarma continues to be a trusted path for holistic health and harmony.
//           </p>
//         </div>

//         {/* Divider on mobile */}
//         <div className="sm:hidden border-t border-border" />

//         {/* ------------ Right Section ------------ */}
//         <div className="text-center sm:text-right">
//           <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
//           <ul className="flex flex-col gap-2 text-gray-600">
//             <li>
//               <a
//                 href="tel:+911234567890"
//                 className="inline-block px-3 py-2 rounded-md hover:bg-muted transition-colors touch-target"
//               >
//                 1234567890
//               </a>
//             </li>
//             <li className="break-words">
//               <a
//                 href="mailto:ayursutra24@gmail.com"
//                 className="inline-block px-3 py-2 rounded-md hover:bg-muted transition-colors touch-target"
//               >
//                 ayursutra24@gmail.com
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Footer;





import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="mt-20 px-4 md:px-10 pb-12 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* --- DYNAMIC DIVIDER --- */}
        <div className="flex items-center gap-6 mb-16 opacity-30">
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-primary shrink-0">AyurSutra Wellness</span>
          <div className="h-[1px] w-full bg-gradient-to-r from-primary via-transparent to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-20">
          
          {/* ------------ LEFT SECTION: BRAND IDENTITY (4 Cols) ------------ */}
          <div className="md:col-span-5 space-y-8">
            <div className="group cursor-default w-fit">
              <img 
                className="w-44 transition-all duration-700 group-hover:scale-105" 
                src={assets.logo} 
                alt="Ayursutra logo" 
              />
              <div className="h-0.5 w-0 group-hover:w-full bg-primary transition-all duration-700 mt-2"></div>
            </div>
            
            <p className="text-gray-500 text-sm leading-relaxed font-light italic max-w-md">
              "Panchkarma is the art of returning the soul to its original state of purity. 
              Our sanctuary combines ancient Vedic traditions with modern clinical precision 
              to restore your natural rhythm."
            </p>

            <div className="flex gap-4">
              {['In', 'Fb', 'Tw'].map((icon) => (
                <div key={icon} className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-emerald-50 transition-all duration-500 cursor-pointer transform hover:-translate-y-1">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* ------------ MIDDLE SECTION: QUICK LINKS (3 Cols) ------------ */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home Sanctuary', path: '/' },
                { name: 'Our Specialists', path: '/doctors' },
                { name: 'Contact Concierge', path: '/contact' },
                { name: 'About Rituals', path: '/about' }
              ].map((link) => (
                <li 
                  key={link.name}
                  onClick={() => { navigate(link.path); window.scrollTo(0,0); }}
                  className="text-gray-600 text-sm font-light hover:text-primary hover:translate-x-2 transition-all duration-300 cursor-pointer w-fit"
                >
                  {link.name}
                </li>
              ))}
            </ul>
          </div>

          {/* ------------ RIGHT SECTION: GET IN TOUCH (4 Cols) ------------ */}
          <div className="md:col-span-4">
            <div className="bg-white rounded-[2.5rem] p-8 border border-emerald-50 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.03)] group hover:shadow-xl transition-all duration-700 relative overflow-hidden">
              {/* Decorative background aura for the contact card */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-[2000ms]"></div>
              
              <h4 className="text-lg font-serif italic text-gray-900 mb-6 group-hover:text-primary transition-colors">Get in Touch</h4>
              
              <div className="space-y-4 relative z-10">
                <a 
                  href="tel:+911234567890" 
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary transition-colors group/tel"
                >
                  <span className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center group-hover/tel:bg-primary group-hover/tel:text-white transition-all">📞</span>
                  +91 12345 67890
                </a>
                
                <a 
                  href="mailto:ayursutra24@gmail.com" 
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary transition-colors group/mail"
                >
                  <span className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center group-hover/mail:bg-primary group-hover/mail:text-white transition-all">📧</span>
                  ayursutra24@gmail.com
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-50">
                 <p className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-widest leading-relaxed">
                   Available for consultations <br /> Mon — Sat: 9am - 7pm
                 </p>
              </div>
            </div>
          </div>
        </div>

        {/* ------------ BOTTOM BAR ------------ */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
          <p className="text-[9px] uppercase tracking-[0.5em] text-gray-500 font-bold">
            © 2026 AyurSutra Luxury Excellence. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Rituals</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Client Terms</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .font-serif { font-family: 'Playfair Display', serif; }
      `}</style>
    </footer>
  );
};

export default Footer;