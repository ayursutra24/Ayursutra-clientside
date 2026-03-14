// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import axios from "axios";
// import { toast } from "react-toastify";
// import Header from "../components/ui/Header";

// const MyProfile = () => {
//   const { userData, setUserData, token, backendUrl, loadUserProfileData, setToken } =
//     useContext(AppContext);
//   const navigate = useNavigate();

//   const [isEdit, setIsEdit] = useState(false);
//   const [image, setImage] = useState(false);

//   const updateUserProfileData = async () => {
//     try {
//       const formData = new FormData();

//       formData.append("name", userData.name);
//       formData.append("phone", userData.phone);
//       formData.append("address", JSON.stringify(userData.address));
//       formData.append("gender", userData.gender);
//       formData.append("dob", userData.dob);

//       image && formData.append("image", image);

//       const { data } = await axios.post(
//         backendUrl + "/api/user/update-profile",
//         formData,
//         { headers: { token } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         await loadUserProfileData();
//         setIsEdit(false);
//         setImage(false);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     setUserData(false);
//     setToken('');
//     navigate('/');
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <Header
//         userRole="patient"
//         isAuthenticated={!!token}
//         userName={userData?.name || "User"}
//         onLogout={handleLogout}
//       />
      
//       <main className="pt-16">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
//           <div className="mb-6 sm:mb-8">
//             <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
//               My Profile
//             </h1>
//             <p className="text-text-secondary text-sm sm:text-base">
//               Manage your personal information and account settings
//             </p>
//           </div>

//           {userData ? (
//             <div className="bg-card rounded-lg p-4 sm:p-6 shadow-breathing max-w-2xl">
//               <div className="flex flex-col gap-6">
//                 {/* Profile Image Section */}
//                 <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
//                   {isEdit ? (
//                     <label htmlFor="image" className="flex-shrink-0">
//                       <div className="inline-block relative cursor-pointer">
//                         <img
//                           className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-primary/20 opacity-75"
//                           src={image ? URL.createObjectURL(image) : userData.image}
//                           alt="Profile"
//                         />
//                         <div className="absolute bottom-0 right-0 w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-full flex items-center justify-center">
//                           <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7m0 0V5a2 2 0 012-2h6l2 2h6a2 2 0 012 2v2M7 13l3 3 7-7" />
//                           </svg>
//                         </div>
//                       </div>
//                       <input
//                         onChange={(e) => setImage(e.target.files[0])}
//                         type="file"
//                         id="image"
//                         accept="image/*"
//                         hidden
//                       />
//                     </label>
//                   ) : (
//                     <img 
//                       className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-primary/20 flex-shrink-0" 
//                       src={userData.image} 
//                       alt="Profile" 
//                     />
//                   )}
                  
//                   <div className="flex-1 text-center sm:text-left">
//                     {isEdit ? (
//                       <input
//                         className="text-xl sm:text-2xl font-heading font-semibold bg-background border border-border rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
//                         type="text"
//                         value={userData.name}
//                         onChange={(e) =>
//                           setUserData((prev) => ({ ...prev, name: e.target.value }))
//                         }
//                       />
//                     ) : (
//                       <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
//                         {userData.name}
//                       </h2>
//                     )}
//                     <p className="text-text-secondary mt-1 text-sm sm:text-base break-words">{userData.email}</p>
//                   </div>
//                 </div>

//                 {/* Divider */}
//                 <div className="border-t border-border"></div>
//                 {/* Contact Information Section */}
//                 <div>
//                   <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-4">
//                     Contact Information
//                   </h3>
//                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-foreground mb-2">
//                         Email Address
//                       </label>
//                       <p className="text-text-secondary bg-muted px-3 py-2 rounded-md text-sm break-words">
//                         {userData.email}
//                       </p>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-foreground mb-2">
//                         Phone Number
//                       </label>
//                       {isEdit ? (
//                         <input
//                           className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
//                           type="tel"
//                           placeholder="Enter phone number"
//                           value={userData.phone}
//                           onChange={(e) =>
//                             setUserData((prev) => ({ ...prev, phone: e.target.value }))
//                           }
//                         />
//                       ) : (
//                         <p className="text-text-secondary bg-muted px-3 py-2 rounded-md text-sm">
//                           {userData.phone || 'Not provided'}
//                         </p>
//                       )}
//                     </div>
//                   </div>

//                   <div className="mt-4">
//                     <label className="block text-sm font-medium text-foreground mb-2">
//                       Address
//                     </label>
//                     {isEdit ? (
//                       <div className="space-y-2">
//                         <input
//                           className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
//                           placeholder="Address Line 1"
//                           onChange={(e) =>
//                             setUserData((prev) => ({
//                               ...prev,
//                               address: { ...prev.address, line1: e.target.value },
//                             }))
//                           }
//                           value={userData.address?.line1 || ''}
//                           type="text"
//                         />
//                         <input
//                           className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
//                           placeholder="Address Line 2"
//                           onChange={(e) =>
//                             setUserData((prev) => ({
//                               ...prev,
//                               address: { ...prev.address, line2: e.target.value },
//                             }))
//                           }
//                           value={userData.address?.line2 || ''}
//                           type="text"
//                         />
//                       </div>
//                     ) : (
//                       <p className="text-text-secondary bg-muted px-3 py-2 rounded-md whitespace-pre-line text-sm">
//                         {userData.address?.line1 && userData.address?.line2 
//                           ? `${userData.address.line1}\n${userData.address.line2}`
//                           : userData.address?.line1 || 'Not provided'
//                         }
//                       </p>
//                     )}
//                   </div>
//                 </div>
//                 {/* Basic Information Section */}
//                 <div>
//                   <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-4">
//                     Basic Information
//                   </h3>
//                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-foreground mb-2">
//                         Gender
//                       </label>
//                       {isEdit ? (
//                         <select
//                           className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
//                           onChange={(e) =>
//                             setUserData((prev) => ({ ...prev, gender: e.target.value }))
//                           }
//                           value={userData.gender || ''}
//                         >
//                           <option value="">Select Gender</option>
//                           <option value="Male">Male</option>
//                           <option value="Female">Female</option>
//                           <option value="Other">Other</option>
//                         </select>
//                       ) : (
//                         <p className="text-text-secondary bg-muted px-3 py-2 rounded-md text-sm">
//                           {userData.gender || 'Not provided'}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-foreground mb-2">
//                         Date of Birth
//                       </label>
//                       {isEdit ? (
//                         <input
//                           className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
//                           type="date"
//                           onChange={(e) =>
//                             setUserData((prev) => ({ ...prev, dob: e.target.value }))
//                           }
//                           value={userData.dob || ''}
//                         />
//                       ) : (
//                         <p className="text-text-secondary bg-muted px-3 py-2 rounded-md text-sm">
//                           {userData.dob || 'Not provided'}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
//                   {isEdit ? (
//                     <>
//                       <button
//                         className="bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-primary/90 transition-colors font-medium text-sm sm:text-base touch-target flex-1 sm:flex-none order-1 sm:order-1"
//                         onClick={updateUserProfileData}
//                       >
//                         💾 Save Changes
//                       </button>
//                       <button
//                         className="border border-border px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-muted transition-colors font-medium text-sm sm:text-base touch-target flex-1 sm:flex-none order-2 sm:order-2"
//                         onClick={() => {
//                           setIsEdit(false);
//                           setImage(false);
//                           loadUserProfileData(); // Reset to original data
//                         }}
//                       >
//                         ❌ Cancel
//                       </button>
//                     </>
//                   ) : (
//                     <button
//                       className="bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-primary/90 transition-colors font-medium text-sm sm:text-base touch-target w-full sm:w-auto"
//                       onClick={() => setIsEdit(true)}
//                     >
//                       ✏️ Edit Profile
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="bg-card rounded-lg p-4 sm:p-6 shadow-breathing max-w-2xl">
//               <div className="animate-pulse">
//                 <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6">
//                   <div className="w-24 h-24 sm:w-32 sm:h-32 bg-muted rounded-full flex-shrink-0"></div>
//                   <div className="flex-1 text-center sm:text-left">
//                     <div className="h-6 sm:h-8 bg-muted rounded w-32 sm:w-48 mb-2 mx-auto sm:mx-0"></div>
//                     <div className="h-3 sm:h-4 bg-muted rounded w-48 sm:w-64 mx-auto sm:mx-0"></div>
//                   </div>
//                 </div>
//                 <div className="space-y-4">
//                   <div className="h-3 sm:h-4 bg-muted rounded w-full"></div>
//                   <div className="h-3 sm:h-4 bg-muted rounded w-3/4"></div>
//                   <div className="h-3 sm:h-4 bg-muted rounded w-1/2"></div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default MyProfile;




import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import Header from "../components/ui/Header";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData, setToken } =
    useContext(AppContext);
  const navigate = useNavigate();

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#2D2D2D] selection:bg-emerald-100/50 overflow-x-hidden">
      <Header
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"}
        onLogout={handleLogout}
      />
      
      <main className="pt-28 pb-20 relative px-6 lg:px-16">
        {/* --- DYNAMIC BACKGROUND AURA --- */}
        <div className="absolute top-[-5%] right-[-5%] w-[45rem] h-[45rem] bg-emerald-100/40 rounded-full blur-[140px] -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-[-10%] w-[35rem] h-[35rem] bg-orange-50/30 rounded-full blur-[100px] -z-10"></div>

        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 text-center md:text-left animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
               <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-800">Account Sanctuary</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight">
              Personal <span className="italic font-light text-emerald-600">Profile</span>
            </h1>
            <p className="text-gray-500 font-light mt-2 italic">Refining your presence in the AyurSutra ecosystem.</p>
          </div>

          {userData ? (
            <div className="relative group animate-in zoom-in-95 duration-700">
              {/* Decorative Card Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-100 via-transparent to-orange-50 rounded-[3.5rem] blur-2xl opacity-50"></div>
              
              <div className="relative bg-white/70 backdrop-blur-3xl border border-white rounded-[3.5rem] p-8 md:p-16 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.05)] overflow-hidden">
                
                {/* --- PROFILE TOP SECTION --- */}
                <div className="flex flex-col md:flex-row items-center gap-10 mb-16 pb-12 border-b border-emerald-50/50">
                  <div className="relative group">
                    {isEdit ? (
                      <label htmlFor="image" className="cursor-pointer block relative">
                        <img
                          className="w-40 h-40 rounded-[3rem] object-cover border-4 border-white shadow-xl opacity-80 group-hover:opacity-100 transition-all duration-500"
                          src={image ? URL.createObjectURL(image) : userData.image}
                          alt="Profile"
                        />
                        <div className="absolute inset-0 bg-emerald-900/20 rounded-[3rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <span className="text-white text-xs font-bold uppercase tracking-widest">Change</span>
                        </div>
                        <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                      </label>
                    ) : (
                      <div className="relative">
                        <img 
                          className="w-40 h-40 rounded-[3rem] object-cover border-4 border-white shadow-2xl transition-transform duration-700 hover:scale-105" 
                          src={userData.image} 
                          alt="Profile" 
                        />
                        <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl shadow-lg border border-emerald-50">
                           <span className="text-xl">🌿</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 text-center md:text-left space-y-4">
                    {isEdit ? (
                      <input
                        className="text-3xl font-serif bg-white/50 border border-emerald-100 rounded-2xl px-6 py-3 w-full focus:ring-4 focus:ring-emerald-50 focus:border-emerald-200 outline-none transition-all"
                        type="text"
                        value={userData.name}
                        onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Your Full Name"
                      />
                    ) : (
                      <h2 className="text-4xl md:text-5xl font-serif italic text-gray-900 tracking-tight">
                        {userData.name}
                      </h2>
                    )}
                    <p className="text-emerald-700/60 font-medium tracking-widest uppercase text-xs">{userData.email}</p>
                  </div>
                </div>

                {/* --- GRID DATA SECTION --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  
                  {/* Left Column: Contact */}
                  <div className="space-y-8 animate-in slide-in-from-left-4 duration-1000 delay-100">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-900/30 mb-4 block">Primary Contact</label>
                      <div className="bg-emerald-50/30 border border-emerald-100/50 p-6 rounded-[2rem] group hover:bg-white hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-500">
                         {isEdit ? (
                           <input
                             className="bg-transparent border-b border-emerald-200 w-full text-sm py-2 focus:border-emerald-500 outline-none font-medium"
                             type="tel"
                             value={userData.phone}
                             onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))}
                           />
                         ) : (
                           <p className="text-gray-700 font-medium">{userData.phone || 'Enter Phone'}</p>
                         )}
                         <p className="text-[9px] text-gray-400 mt-2 uppercase tracking-widest">Mobile Number</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-900/30 mb-4 block">Physical Address</label>
                      <div className="bg-emerald-50/30 border border-emerald-100/50 p-6 rounded-[2rem] group hover:bg-white transition-all duration-500">
                         {isEdit ? (
                           <div className="space-y-3">
                             <input className="bg-transparent border-b border-emerald-200 w-full text-sm py-1 outline-none" placeholder="Line 1" value={userData.address?.line1 || ''} onChange={(e) => setUserData(prev => ({...prev, address: {...prev.address, line1: e.target.value}}))} />
                             <input className="bg-transparent border-b border-emerald-200 w-full text-sm py-1 outline-none" placeholder="Line 2" value={userData.address?.line2 || ''} onChange={(e) => setUserData(prev => ({...prev, address: {...prev.address, line2: e.target.value}}))} />
                           </div>
                         ) : (
                           <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line font-medium italic">
                             {userData.address?.line1 && userData.address?.line2 
                               ? `${userData.address.line1}\n${userData.address.line2}`
                               : userData.address?.line1 || 'No address provided'}
                           </p>
                         )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Identity */}
                  <div className="space-y-8 animate-in slide-in-from-right-4 duration-1000 delay-200">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-900/30 mb-4 block">Personal Identity</label>
                      <div className="bg-emerald-50/30 border border-emerald-100/50 p-6 rounded-[2rem] group hover:bg-white transition-all duration-500">
                         {isEdit ? (
                           <select 
                            className="bg-transparent w-full text-sm focus:outline-none" 
                            value={userData.gender} 
                            onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                           >
                             <option value="Male">Male Identity</option>
                             <option value="Female">Female Identity</option>
                             <option value="Other">Fluid</option>
                           </select>
                         ) : (
                           <p className="text-gray-700 font-medium">{userData.gender || 'Specify'}</p>
                         )}
                         <p className="text-[9px] text-gray-400 mt-2 uppercase tracking-widest">Biological Essence</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-900/30 mb-4 block">Life Timeline</label>
                      <div className="bg-emerald-50/30 border border-emerald-100/50 p-6 rounded-[2rem] group hover:bg-white transition-all duration-500">
                         {isEdit ? (
                           <input type="date" className="bg-transparent w-full text-sm outline-none" value={userData.dob} onChange={(e) => setUserData(prev => ({...prev, dob: e.target.value}))} />
                         ) : (
                           <p className="text-gray-700 font-medium">{userData.dob || 'Add DOB'}</p>
                         )}
                         <p className="text-[9px] text-gray-400 mt-2 uppercase tracking-widest">Date of Birth</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* --- ACTION BUTTONS --- */}
                <div className="mt-16 flex justify-center gap-6">
                  {isEdit ? (
                    <>
                      <button
                        onClick={updateUserProfileData}
                        className="px-10 py-4 bg-emerald-950 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-2xl hover:bg-emerald-800 transition-all transform hover:-translate-y-1 active:scale-95"
                      >
                        Commit Changes
                      </button>
                      <button
                        onClick={() => { setIsEdit(false); setImage(false); loadUserProfileData(); }}
                        className="px-10 py-4 border-2 border-emerald-100 text-emerald-900 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-50 transition-all"
                      >
                        Discard
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEdit(true)}
                      className="px-12 py-5 bg-emerald-900 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-xl shadow-emerald-900/20 hover:bg-emerald-800 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
                    >
                      <span className="text-lg">✨</span> Refine Profile
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
               <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        .font-serif { font-family: 'Playfair Display', serif; }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default MyProfile;