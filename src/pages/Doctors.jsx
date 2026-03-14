import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import ModernHeader from '../components/ui/Header';

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const navigate = useNavigate();
  const { doctors, token, userData, setUserData, setToken } = useContext(AppContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  const therapies = [
    { name: "Vamana Therapy", label: "Vamana (Emesis)" },
    { name: "Virechana Therapy", label: "Virechana (Purgation)" },
    { name: "Basti Therapy", label: "Basti (Enema)" },
    { name: "Nasya Therapy", label: "Nasya (Nasal)" },
    { name: "Raktamokshana Therapy", label: "Raktamokshana" },
    { name: "Complete PanchKarma", label: "Full Program" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#1A1A1A]">
      <ModernHeader
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"}
        onLogout={handleLogout}
      />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-12 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Certified Practitioners
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4">
            Meet the <span className="italic font-light text-primary">Masters</span>
          </h1>
          <p className="text-gray-500 max-w-2xl font-light text-lg">
            Every specialist at AyurSutra is a verified guardian of traditional Ayurvedic lineages.
          </p>
        </div>

        <div className="sticky top-20 z-30 bg-[#FDFBF9]/80 backdrop-blur-md border-y border-gray-100 mb-12">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
              <button
                onClick={() => navigate("/doctors")}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${!speciality ? "bg-primary text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"}`}
              >
                All Specialists
              </button>
              {therapies.map((item) => (
                <button
                  key={item.name}
                  onClick={() => speciality === item.name ? navigate("/doctors") : navigate(`/doctors/${item.name}`)}
                  className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${speciality === item.name ? "bg-primary text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filterDoc.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="group bg-white rounded-[2rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-50"
              >
                <div className="relative h-72 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.image} alt={item.name} />
                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-2 ${item.available ? "bg-emerald-500/20 text-emerald-100" : "bg-gray-500/20 text-gray-100"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.available ? "bg-emerald-400" : "bg-gray-400"}`}></span>
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.available ? "Active" : "Away"}</span>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.speciality}</p>
                  <h3 className="text-2xl font-serif text-gray-900 mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                  <button className="w-full mt-4 py-4 rounded-xl border border-gray-100 group-hover:bg-primary group-hover:text-white transition-all text-xs font-bold uppercase tracking-widest">
                    Request Consultation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Doctors;