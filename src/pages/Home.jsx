

import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import ModernHeader from '../components/ui/Header'
import Button from '../components/ui/Button'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const Home = () => {
  const { token, userData, setUserData, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#1A1A1A] selection:bg-primary/20 overflow-x-hidden">
      <ModernHeader
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"}
        onLogout={handleLogout}
      />

      <main className="relative">
        {/* --- 1. HERO SECTION (VIDEO REPLACEMENT) --- */}
        <section className="relative h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-[#E5E0DA] clip-path-hero animate-pulse-slow"></div>
            <div className="absolute top-[20%] left-[5%] w-72 h-72 bg-primary/5 rounded-full blur-[100px]"></div>
          </div>
          <div className="container mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="bg-white/40 backdrop-blur-xl p-8 lg:p-16 rounded-[2rem] border border-white/50 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-primary/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500">Elite Ayurvedic Retreat</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-serif font-medium leading-[1.1] mb-6">
                The Art of <br />
                <span className="italic font-light text-primary">Sacred Healing</span>
              </h1>
              <p className="text-lg text-gray-600 mb-10 max-w-md leading-relaxed font-light">
                Experience the pinnacle of PanchKarma. A synthesis of ancient wisdom and modern luxury.
              </p>
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => document.getElementById("speciality")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-8 py-4 bg-primary text-white rounded-full font-semibold shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-1"
                >
                  Begin Journey
                </button>
                <button onClick={() => navigate('/quick-booking')} className="text-sm font-bold tracking-widest uppercase border-b-2 border-primary/20 hover:border-primary transition-all py-1">Quick Consult →</button>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              {/* VIDEO CONTAINER - Replaced Image here */}
              <div className="relative z-20 translate-x-10 animate-float">
                <video 
                  className="w-[420px] h-[580px] object-cover rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[10px] border-white"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  {/* You can replace this URL with your local video file path later */}
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-herbal-tea-preparation-with-dried-flowers-40034-large.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* --- 2. DYNAMIC PANCHAKARMA THERAPY --- */}
        <section id="speciality" className="py-32 bg-white relative z-20 rounded-t-[5rem] -mt-16 shadow-2xl">
          <div className="container mx-auto px-6 lg:px-16">
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
              <div className="lg:col-span-5">
                <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold mb-4">Five-Fold Purification</h2>
                <p className="text-5xl lg:text-6xl font-serif text-gray-900 leading-[1.1]">
                  Choose Your <br />
                  <span className="italic font-light">Panchakarma</span>
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-gray-500 text-lg leading-relaxed font-light border-l-4 border-primary/10 pl-8">
                  From Vamana to Nasya, explore therapies designed to detoxify at the cellular level. Hover to reveal the essence of each sacred treatment.
                </p>
              </div>
            </div>
            
            <div className="relative p-2 bg-[#F9F7F5] rounded-[4rem] border border-gray-100 group transition-all duration-700 hover:bg-white hover:shadow-2xl">
               <div className="p-8 md:p-12 transition-transform duration-700">
                  <SpecialityMenu />
               </div>
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
            </div>
          </div>
        </section>

        {/* --- 3. FEATURED SPECIALISTS --- */}
        <section className="py-24 bg-[#F0F4F1]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif text-emerald-950 mb-4 tracking-tight">Featured Masters</h2>
                <p className="text-emerald-800/60 max-w-lg italic font-light">Every doctor at AyurSutra is verified for clinical excellence.</p>
              </div>
              <button onClick={() => navigate('/doctors')} className="px-6 py-3 bg-white border border-emerald-900/10 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-emerald-950 hover:text-white transition-all">Explore Full Directory</button>
            </div>
            <TopDoctors />
          </div>
        </section>

        {/* --- 4. START YOUR WELLNESS JOURNEY --- */}
        <section className="py-20 px-6 lg:px-16 bg-[#F0F4F1]">
          <div className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-[4rem] shadow-2xl group">
             <div className="absolute inset-0 bg-[#2D4221] group-hover:scale-110 transition-transform duration-[2000ms]"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-10 py-20 lg:px-24">
                <div className="md:w-3/5 text-center md:text-left space-y-10">
                  <h2 className="text-5xl lg:text-7xl font-serif text-white leading-tight">
                    Begin Your Journey <br />
                    <span className="text-[#C5D9B8] italic">With 10+ Certified Specialists</span>
                  </h2>
                  <button 
                    onClick={() => navigate('/login')}
                    className="px-12 py-6 bg-white text-[#2D4221] rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-[#C5D9B8] transition-all shadow-2xl hover:-translate-y-2 flex items-center gap-4 mx-auto md:mx-0"
                  >
                    Start Wellness Journey <span className="text-lg">→</span>
                  </button>
                </div>
                <div className="md:w-2/5 mt-16 md:mt-0 relative">
                   <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-2 rounded-[3rem] rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl">
                      <img src={assets.header_img} className="w-full h-80 object-cover rounded-[2.8rem] grayscale-[30%] hover:grayscale-0 transition-all duration-500" alt="Specialist" />
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* --- 5. SMART BOOKING --- */}
        <section className="py-32 px-6 lg:px-16 bg-white">
          <div className="bg-[#1A1A1A] rounded-[5rem] p-12 lg:p-24 relative overflow-hidden">
             <div className="absolute top-[-50%] left-[-10%] w-[100%] h-[200%] bg-gradient-to-r from-primary/5 via-transparent to-transparent rotate-12"></div>
             
             <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                <div className="space-y-10">
                  <h2 className="text-5xl lg:text-7xl font-serif text-white leading-tight">
                    Booking Without <br/><span className="text-primary italic">Complexity.</span>
                  </h2>
                  <p className="text-gray-400 text-xl font-light leading-relaxed max-w-lg">
                    Speak your schedule into existence. Our concierge interprets your needs instantly, ensuring your path to healing is effortless.
                  </p>
                  <Button variant="secondary" size="xl" className="rounded-full bg-primary text-white hover:bg-white hover:text-black transition-all px-14 py-8 text-lg font-bold shadow-2xl" onClick={() => navigate('/quick-booking')}>
                    Launch Smart Concierge
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                   <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] hover:-translate-y-4 transition-all duration-500 group shadow-xl">
                      <div className="h-1 w-12 bg-primary mb-6 group-hover:w-full transition-all duration-700"></div>
                      <h4 className="text-white font-serif text-2xl mb-4 italic">Natural Voice</h4>
                      <p className="text-gray-500 text-sm font-light">Describe your ailment in plain words; our system understands your intent perfectly.</p>
                   </div>
                   <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] hover:-translate-y-4 transition-all duration-500 lg:translate-y-12 group shadow-xl">
                      <div className="h-1 w-12 bg-accent mb-6 group-hover:w-full transition-all duration-700"></div>
                      <h4 className="text-white font-serif text-2xl mb-4 italic">Prakriti Match</h4>
                      <p className="text-gray-500 text-sm font-light">Intelligent routing that pairs you with specialists based on your body constitution.</p>
                   </div>
                   <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] hover:-translate-y-4 transition-all duration-500 group shadow-xl">
                      <div className="h-1 w-12 bg-primary mb-6 group-hover:w-full transition-all duration-700"></div>
                      <h4 className="text-white font-serif text-2xl mb-4 italic">Instant Access</h4>
                      <p className="text-gray-500 text-sm font-light">Direct real-time slot synchronization for prioritized wellness sessions.</p>
                   </div>
                   <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] hover:-translate-y-4 transition-all duration-500 lg:translate-y-12 group shadow-xl">
                      <div className="h-1 w-12 bg-accent mb-6 group-hover:w-full transition-all duration-700"></div>
                      <h4 className="text-white font-serif text-2xl mb-4 italic">Lineage Care</h4>
                      <p className="text-gray-500 text-sm font-light">Experience protocols curated by doctors from authentic Ayurvedic lineages.</p>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* --- 6. FOOTER --- */}
        <footer className="mt-20 px-3 sm:px-4 lg:px-8 pb-12 bg-transparent">
          <div className="max-w-7xl mx-auto border-t border-gray-100 pt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
              
              <div className="space-y-8">
                <div className="group cursor-default w-fit">
                  <h3 className="text-4xl font-serif italic text-primary transition-all duration-500 group-hover:tracking-widest">
                    AyurSutra
                  </h3>
                  <div className="h-0.5 w-0 group-hover:w-full bg-primary transition-all duration-700 mt-1"></div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed font-light max-w-xs">
                  A sanctuary for total cellular restoration, where ancient wisdom meets the modern aesthetic.
                </p>
                <div className="flex gap-4">
                  {['In', 'Fb', 'Tw'].map((icon) => (
                    <div key={icon} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-500 cursor-pointer transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                      {icon}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-10">Sanctuary</h4>
                <ul className="space-y-6 text-sm text-gray-600 font-light">
                  {[
                    { name: 'The Retreat', path: '/' },
                    { name: 'Our Masters', path: '/doctors' },
                    { name: 'Our Story', path: '/about' }
                  ].map((link) => (
                    <li 
                      key={link.name} 
                      className="hover:text-primary hover:translate-x-3 transition-all duration-300 cursor-pointer w-fit block"
                      onClick={() => navigate(link.path)}
                    >
                      {link.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-10">Legal</h4>
                <ul className="space-y-6 text-sm text-gray-600 font-light">
                  {['Privacy Policy', 'Client Terms'].map((item) => (
                    <li key={item} className="hover:text-primary hover:translate-x-3 transition-all duration-300 cursor-pointer w-fit block">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-700 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-1000"></div>
                <h4 className="text-lg font-serif italic text-gray-900 mb-4 group-hover:text-primary transition-colors relative z-10">The Circle</h4>
                <p className="text-[11px] text-gray-400 mb-8 leading-relaxed font-light relative z-10">Join 5000+ members receiving curated wellness rituals.</p>
                <div className="relative z-10">
                  <input 
                    type="text" 
                    placeholder="Email Address" 
                    className="bg-transparent border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-primary w-full transition-all placeholder:text-gray-300" 
                  />
                  <button className="absolute right-0 bottom-2 text-primary font-bold text-xl hover:translate-x-2 transition-transform duration-300">
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
              <p className="text-[9px] uppercase tracking-[0.6em] text-gray-400 font-bold">
                © 2026 AyurSutra Luxury Excellence.
              </p>
              <div className="flex gap-12 text-[9px] uppercase tracking-[0.4em] text-gray-400 font-bold">
                <span className="hover:text-primary transition-colors cursor-pointer tracking-[0.2em]">Designed for Wellness</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style jsx>{`
        .clip-path-hero { clip-path: polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%); }
        @keyframes float { 0%, 100% { transform: translateY(0) translateX(20px); } 50% { transform: translateY(-20px) translateX(20px); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse 8s ease-in-out infinite; }
      `}</style>
    </div>
  )
}

export default Home;