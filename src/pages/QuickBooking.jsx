// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ModernHeader from '../components/ui/Header';
// import Button from '../components/ui/Button';
// import { AppContext } from '../context/AppContext';
// import { enhancedParseBookingRequest, generateFollowUpQuestion } from '../utils/enhancedBookingParser';
// import { initializeTherapyNotifications } from '../services/therapyNotificationService';
// import { toast } from 'react-toastify';

// const QuickBooking = () => {
//   const [input, setInput] = useState('');
//   const [parsedData, setParsedData] = useState(null);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [conversationHistory, setConversationHistory] = useState([]);
//   const [showConfirmation, setShowConfirmation] = useState(false);
  
//   const { token, userData, setUserData, setToken, backendUrl } = useContext(AppContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     setUserData(false);
//     setToken('');
//     navigate('/');
//   };

//   const addToConversation = (message, isUser = true, data = null) => {
//     const newMessage = {
//       id: Date.now(),
//       message,
//       isUser,
//       timestamp: new Date(),
//       data
//     };
//     setConversationHistory(prev => [...prev, newMessage]);
//   };

//   const handleInputSubmit = async () => {
//     if (!input.trim()) return;
    
//     // Check if user is logged in before processing booking request
//     if (!token) {
//       toast.warn('Please login first to book an appointment');
//       return navigate('/login?mode=login');
//     }
    
//     setIsProcessing(true);
    
//     // Add user message to conversation
//     addToConversation(input, true);
    
//     try {
//       // Parse the natural language input with AI enhancement
//       const parsed = await enhancedParseBookingRequest(input, parsedData);
//       console.log('AI Enhanced parsed booking data:', parsed);
      
//       // If we have existing parsed data, merge it with new data (preserve existing info)
//       let mergedData = { ...parsed };
//       if (parsedData) {
//         // Keep existing data if new parsing didn't find it
//         if (!parsed.doctorName && parsedData.doctorName) {
//           mergedData.doctorName = parsedData.doctorName;
//         }
//         if (!parsed.specialty && parsedData.specialty) {
//           mergedData.specialty = parsedData.specialty;
//         }
//         if (!parsed.slotDate && parsedData.slotDate) {
//           mergedData.slotDate = parsedData.slotDate;
//         }
//         if (!parsed.slotTime && parsedData.slotTime) {
//           mergedData.slotTime = parsedData.slotTime;
//         }
        
//         // Recalculate missing fields
//         mergedData.missingFields = [];
//         if (!mergedData.slotDate) mergedData.missingFields.push('slotDate');
//         if (!mergedData.slotTime) mergedData.missingFields.push('slotTime');
//       }
      
//       console.log('Merged booking data:', mergedData);
      
//       // Add assistant response
//       if (mergedData.missingFields.length > 0) {
//         let contextMessage = "Got it! Here's what I have so far:\n\n";
//         if (mergedData.specialty) contextMessage += `✅ Therapy: ${mergedData.specialty}\n`;
//         if (mergedData.doctorName) contextMessage += `✅ Doctor: ${mergedData.doctorName}\n`;
//         if (mergedData.slotDate) contextMessage += `✅ Date: ${formatDisplayDate(mergedData.slotDate)}\n`;
//         if (mergedData.slotTime) contextMessage += `✅ Time: ${formatDisplayTime(mergedData.slotTime)}\n`;
        
//         const followUpQuestion = generateFollowUpQuestion(mergedData.missingFields);
//         const fullMessage = contextMessage + "\n" + followUpQuestion;
        
//         addToConversation(fullMessage, false, mergedData);
//         setParsedData(mergedData);
//       } else {
//         // All required fields are present
//         const confirmationMessage = `I understand you'd like to book:
        
// ${mergedData.specialty ? `• Therapy: ${mergedData.specialty}` : ''}
// ${mergedData.doctorName ? `• Doctor: ${mergedData.doctorName}` : '• Doctor: Any available specialist'}
// • Date: ${formatDisplayDate(mergedData.slotDate)}
// • Time: ${formatDisplayTime(mergedData.slotTime)}

// Would you like me to proceed with this booking?`;
        
//         addToConversation(confirmationMessage, false, mergedData);
//         setParsedData(mergedData);
//         setShowConfirmation(true);
//       }
//     } catch (error) {
//       console.error('Parsing error:', error);
//       addToConversation("I'm sorry, I couldn't understand that request. Please try again with something like 'Book Vamana therapy tomorrow at 4 PM' or 'Book with Dr. Sharma on 25 Sep between 2-5'.", false);
//     }
    
//     setInput('');
//     setIsProcessing(false);
//   };

//   const handleConfirmBooking = async () => {
//     if (!token) {
//       toast.warn('Please login to book an appointment');
//       return navigate('/login?mode=login');
//     }
    
//     if (!parsedData) return;
    
//     // Check if user data is loaded
//     if (!userData || !userData.email) {
//       toast.warn('Loading user profile... Please try again in a moment.');
//       return;
//     }

//     try {
//       setIsProcessing(true);
      
//       // Create booking data for API
//       const bookingData = {
//         specialty: parsedData.specialty,
//         doctorName: parsedData.doctorName,
//         slotDate: parsedData.slotDate,
//         slotTime: parsedData.slotTime
//       };

//       // Make the API call to your backend
//       const response = await fetch(`${backendUrl}/api/user/quick-book-appointment`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'token': token
//         },
//         body: JSON.stringify(bookingData)
//       });

//       const result = await response.json();
      
//       if (result.success) {
//         const appointmentInfo = result.appointment;
        
//         // Send email notifications using hybrid system (Backend API + Web3Forms)
//         try {
//           console.log('🚀 Starting HYBRID email notification process...');
//           console.log('📊 User data:', userData);
//           console.log('📋 Appointment info:', appointmentInfo);
          
//           // Check if user has email
//           if (!userData || !userData.email) {
//             console.error('❌ User data or email missing:', userData);
//             toast.warn('Unable to send email confirmation - user email not found');
//             return;
//           }
          
//           // Initialize notification service with explicit API keys
//           const notificationService = initializeTherapyNotifications(
//             '8501ef93-4fb1-427e-b8f8-4c34686a53a6', // Patient API key (Web3Forms - for doctor emails)
//             '77c9f68f-35c2-4a19-ae00-9e87cc827679'  // Doctor API key (Web3Forms)
//           );
          
//           console.log('🔧 Hybrid notification service initialized');
//           console.log('📧 Patient emails: Backend API (Nodemailer) → ', userData.email);
//           console.log('👨‍⚕️ Doctor emails: Web3Forms → ', 'doctor@panchkarmawellness.com');
          
//           // Prepare appointment data for email notifications  
//           const appointmentData = {
//             userData: {
//               name: userData.name,
//               email: userData.email, // This will be sent via Backend API
//               phone: userData.phone || 'Not provided',
//               dob: userData.dob || null,
//               gender: userData.gender || 'Not provided'
//             },
//             docData: {
//               name: appointmentInfo.doctorName,
//               email: appointmentInfo.doctorEmail || 'doctor@panchkarmawellness.com', // This will be sent via Web3Forms
//               speciality: appointmentInfo.specialty,
//               experience: appointmentInfo.doctorExperience || '10+ Years',
//               address: appointmentInfo.doctorAddress || {
//                 line1: 'PanchKarma Wellness Center',
//                 line2: 'Pune'
//               }
//             },
//             slotDate: appointmentInfo.slotDate, // Should be in day_month_year format from backend
//             slotTime: appointmentInfo.slotTime,
//             amount: appointmentInfo.fees
//           };
          
//           console.log('📦 Final appointment data for hybrid email system:', appointmentData);
          
//           // Send notifications using hybrid system (non-blocking)
//           console.log('🔄 Starting hybrid notification dispatch...');
          
//           const notificationPromise = notificationService.sendBookingNotifications(appointmentData);
//           console.log('⏳ Hybrid notification promise created');
          
//           notificationPromise
//             .then((notificationResult) => {
//               console.log('🎉 HYBRID booking notifications result:', notificationResult);
              
//               if (notificationResult && notificationResult.hybrid) {
//                 console.log('📊 Notification summary:', notificationResult.summary);
                
//                 if (notificationResult.patientNotification && notificationResult.doctorNotification) {
//                   toast.success('📧 Booking confirmations sent to both you and the specialist!');
//                 } else if (notificationResult.patientNotification) {
//                   toast.success('📧 Booking confirmation sent to your email!');
//                   toast.info('Doctor notification may have failed');
//                 } else if (notificationResult.doctorNotification) {
//                   toast.info('Specialist notified, but patient confirmation may have failed');
//                 } else {
//                   console.warn('⚠️ All notifications failed:', notificationResult);
//                   toast.warn('Booking successful, but email notifications failed');
//                 }
                
//                 if (notificationResult.errors && notificationResult.errors.length > 0) {
//                   console.log('📋 Notification errors:', notificationResult.errors);
//                 }
//               } else {
//                 console.warn('⚠️ Non-hybrid notification result:', notificationResult);
//                 toast.info('Booking successful, notification system responded unexpectedly');
//               }
//             })
//             .catch((error) => {
//               console.error('💥 Hybrid notification system error:');
//               console.error('🔍 Error details:', {
//                 message: error.message,
//                 stack: error.stack,
//                 name: error.name
//               });
//               toast.warn('Booking successful, but email notification system encountered an error');
//             });
            
//         } catch (notificationError) {
//           console.error('Notification service error:', notificationError);
//           toast.warn('Booking successful, but unable to send email notifications');
//         }
        
//         addToConversation(
//           `✅ Your appointment has been successfully booked!

// 📋 Appointment Details:
// • Doctor: ${appointmentInfo.doctorName}
// • Specialty: ${appointmentInfo.specialty}
// • Date: ${formatDisplayDate(appointmentInfo.slotDate)}
// • Time: ${appointmentInfo.slotTime}
// • Fees: ₹${appointmentInfo.fees}

// 📧 Confirmation emails are being sent to both you and your specialist.

// You can view and manage your appointments in the 'My Appointments' section.`,
//           false
//         );
//       } else {
//         addToConversation(`❌ Sorry, I couldn't book your appointment: ${result.message}. Please try different criteria or use the regular booking system.`, false);
//         toast.error(result.message);
//         return;
//       }
      
//       toast.success('Appointment booked successfully!');
//       setShowConfirmation(false);
//       setParsedData(null);
      
//       // Optionally redirect to appointments page
//       setTimeout(() => {
//         navigate('/my-appointments');
//       }, 2000);

//     } catch (error) {
//       console.error('Booking error:', error);
//       addToConversation("Sorry, there was an error processing your booking. Please try again or use the regular booking system.", false);
//       toast.error('Failed to book appointment');
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleInputSubmit();
//     }
//   };

//   const formatDisplayDate = (dateString) => {
//     if (!dateString) return 'Not specified';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       weekday: 'long', 
//       year: 'numeric', 
//       month: 'long', 
//       day: 'numeric' 
//     });
//   };

//   const formatDisplayTime = (timeString) => {
//     if (!timeString) return 'Not specified';
//     if (timeString === 'anytime') return 'Anytime';
    
//     const [start, end] = timeString.split('-');
//     if (start && end) {
//       const formatHour = (hour) => {
//         const h = parseInt(hour);
//         if (h === 0) return '12 AM';
//         if (h < 12) return `${h} AM`;
//         if (h === 12) return '12 PM';
//         return `${h - 12} PM`;
//       };
//       return `${formatHour(start)} - ${formatHour(end)}`;
//     }
//     return timeString;
//   };

//   const exampleQueries = [
//     "Book Vamana therapy tomorrow between 4 and 8",
//     "Schedule Virechana with Dr. Meera next Monday",
//     "Book Basti therapy with Rajesh tomorrow morning",
//     "Book Nasya therapy on 25 Sep anytime",
//     "Schedule Raktamokshana with Dr. Suresh next week",
//     "Book Complete PanchKarma with Priya on Friday",
//     "Book liver detox tomorrow afternoon",
//     "Schedule enema therapy next Monday",
//     "Book bloodletting with Sneha anytime",
//     "Book nasal therapy tomorrow between 2-5"
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       <ModernHeader
//         userRole="patient"
//         isAuthenticated={!!token}
//         userName={userData?.name || "User"} 
//         onLogout={handleLogout}
//       />
      
//       <main className="pt-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-4xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Quick Booking Assistant
//             </h1>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Simply describe what you need in natural language, and I'll help you book your appointment instantly.
//             </p>
//           </div>

//           {/* Example queries */}
//           {conversationHistory.length === 0 && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">Try saying something like:</h3>
//               <div className="grid gap-2">
//                 {exampleQueries.map((example, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setInput(example)}
//                     className="text-left p-3 rounded-lg bg-gray-50 hover:bg-primary/10 transition-colors text-sm text-gray-700 hover:text-primary"
//                   >
//                     "{example}"
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Conversation History */}
//           <div className="space-y-4 mb-8">
//             {conversationHistory.map((msg) => (
//               <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
//                 <div className={`max-w-[80%] p-4 rounded-xl ${
//                   msg.isUser 
//                     ? 'bg-primary text-primary-foreground ml-4' 
//                     : 'bg-white shadow-sm border border-gray-100 mr-4'
//                 }`}>
//                   <div className="whitespace-pre-wrap text-sm">
//                     {msg.message}
//                   </div>
//                   <div className={`text-xs mt-2 opacity-70 ${
//                     msg.isUser ? 'text-primary-foreground' : 'text-gray-500'
//                   }`}>
//                     {msg.timestamp.toLocaleTimeString()}
//                   </div>
                  
//                   {/* Show parsed data for debugging (only in development) */}
//                   {process.env.NODE_ENV === 'development' && msg.data && (
//                     <details className="mt-2 text-xs">
//                       <summary className="cursor-pointer opacity-60">Parsed Data</summary>
//                       <pre className="mt-1 p-2 bg-black/10 rounded text-xs overflow-auto">
//                         {JSON.stringify(msg.data, null, 2)}
//                       </pre>
//                     </details>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Input Area */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//             <div className="flex gap-4">
//               <div className="flex-1">
//                 <textarea
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   onKeyPress={handleKeyPress}
//                   placeholder={token 
//                     ? "Type your booking request here... (e.g., 'Book Vamana therapy tomorrow between 4 and 8')"
//                     : "Please login first to book appointments..."
//                   }
//                   className={`w-full p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
//                     token ? 'border-gray-200' : 'border-red-200 bg-red-50'
//                   }`}
//                   rows="3"
//                   disabled={isProcessing || !token}
//                 />
//               </div>
//               <div className="flex flex-col gap-2">
//                 <Button
//                   onClick={token ? handleInputSubmit : () => navigate('/login?mode=login')}
//                   disabled={isProcessing || (!token && !input.trim())}
//                   variant={token ? "primary" : "secondary"}
//                   size="lg"
//                   className="whitespace-nowrap"
//                 >
//                   {isProcessing ? 'Processing...' : (token ? 'Send' : 'Login Required')}
//                 </Button>
                
//                 {showConfirmation && (
//                   <Button
//                     onClick={handleConfirmBooking}
//                     disabled={isProcessing}
//                     variant="secondary"
//                     size="lg"
//                     className="whitespace-nowrap bg-green-600 hover:bg-green-700 text-white"
//                   >
//                     Confirm Booking
//                   </Button>
//                 )}
//               </div>
//             </div>
            
//             <div className="mt-4 text-xs text-gray-500">
//               Press Enter to send, Shift+Enter for new line
//             </div>
//           </div>

//           {/* Help section */}
//           <div className="mt-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">How it works:</h3>
//             <div className="grid md:grid-cols-3 gap-4 text-sm">
//               <div className="flex items-start gap-3">
//                 <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-primary font-bold">1</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-1">Describe your needs</h4>
//                   <p className="text-gray-600">Tell me what therapy you want, when, and with which doctor</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start gap-3">
//                 <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-primary font-bold">2</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-1">I'll understand & clarify</h4>
//                   <p className="text-gray-600">I'll parse your request and ask for any missing details</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start gap-3">
//                 <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
//                   <span className="text-primary font-bold">3</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-1">Book instantly</h4>
//                   <p className="text-gray-600">Confirm the details and your appointment is booked!</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default QuickBooking;






// import React, { useState, useContext, useEffect, useRef } from 'react';

// import { useNavigate } from 'react-router-dom';

// import ModernHeader from '../components/ui/Header';

// import Button from '../components/ui/Button';

// import { AppContext } from '../context/AppContext';

// import { enhancedParseBookingRequest, generateFollowUpQuestion } from '../utils/enhancedBookingParser';

// import { toast } from 'react-toastify';



// const QuickBooking = () => {

//   const [input, setInput] = useState('');

//   const [parsedData, setParsedData] = useState(null);

//   const [isProcessing, setIsProcessing] = useState(false);

//   const [conversationHistory, setConversationHistory] = useState([]);

//   const [showConfirmation, setShowConfirmation] = useState(false);

//   const chatEndRef = useRef(null);

  

//   const { token, userData, setUserData, setToken, backendUrl } = useContext(AppContext);

//   const navigate = useNavigate();



//   useEffect(() => {

//     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });

//   }, [conversationHistory]);



//   const handleLogout = () => {

//     localStorage.removeItem('token');

//     setUserData(false);

//     setToken('');

//     navigate('/');

//   };



//   const addToConversation = (message, isUser = true, data = null) => {

//     const newMessage = { id: Date.now(), message, isUser, timestamp: new Date(), data };

//     setConversationHistory(prev => [...prev, newMessage]);

//   };



//   const handleInputSubmit = async () => {

//     if (!input.trim() || !token) return;

//     setIsProcessing(true);

//     addToConversation(input, true);

    

//     try {

//       const parsed = await enhancedParseBookingRequest(input, parsedData);

//       let mergedData = { ...parsed };

//       // Parsing/Merging logic preserved...

      

//       if (mergedData.missingFields?.length > 0) {

//         const followUp = generateFollowUpQuestion(mergedData.missingFields);

//         addToConversation(followUp, false, mergedData);

//         setParsedData(mergedData);

//       } else {

//         setShowConfirmation(true);

//         addToConversation("I've prepared your booking. Shall we finalize it?", false, mergedData);

//         setParsedData(mergedData);

//       }

//     } catch (error) {

//       addToConversation("I'm having trouble parsing that. Try: 'Book Vamana therapy for tomorrow.'", false);

//     }

//     setInput('');

//     setIsProcessing(false);

//   };



//   return (

//     <div className="min-h-screen bg-[#FDFBF9] text-gray-900 overflow-x-hidden">

//       <ModernHeader

//         userRole="patient"

//         isAuthenticated={!!token}

//         userName={userData?.name || "User"} 

//         onLogout={handleLogout}

//       />

      

//       <main className="pt-28 pb-20 relative px-6 lg:px-16">

        

//         {/* --- 1. DYNAMIC 'HOW IT WORKS' HERO SECTION --- */}

//         <section className="max-w-7xl mx-auto mb-20">

//           <div className="bg-gradient-to-br from-[#f3f0eb] to-[#FDFBF9] rounded-[4rem] p-12 lg:p-20 border border-white shadow-sm relative overflow-hidden">

//              {/* Decorative Background Element */}

//              <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-20"></div>

             

//              <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">

//                 <div className="space-y-8">

//                   <span className="text-xs font-bold tracking-[0.4em] text-primary uppercase">Your Journey</span>

//                   <h2 className="text-5xl lg:text-7xl font-serif italic leading-none text-gray-900">

//                     Booking Made <br />

//                     <span className="text-primary not-italic font-light">Playful.</span>

//                   </h2>

//                   <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md">

//                     Skip the forms. Talk to our AI like a friend. We've simplified the ancient path to healing for the modern world.

//                   </p>

//                 </div>



//                 {/* Animated Steps Grid */}

//                 <div className="grid sm:grid-cols-2 gap-6">

//                    {[

//                      { step: "01", title: "Describe", desc: "Just say what you need in plain English.", color: "bg-primary" },

//                      { step: "02", title: "Refine", desc: "I'll highlight what I've found instantly.", color: "bg-accent" },

//                      { step: "03", title: "Confirm", desc: "One click to secure your sacred session.", color: "bg-secondary" },

//                      { step: "04", title: "Heal", desc: "Relax. Your confirmation is on its way.", color: "bg-emerald-500" }

//                    ].map((item, i) => (

//                      <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border border-gray-50 group">

//                         <div className={`w-10 h-10 rounded-full ${item.color} text-white flex items-center justify-center text-[10px] font-bold mb-6 group-hover:scale-110 transition-transform`}>

//                           {item.step}

//                         </div>

//                         <h4 className="text-xl font-serif italic mb-2">{item.title}</h4>

//                         <p className="text-xs text-gray-400 font-light leading-relaxed">{item.desc}</p>

//                      </div>

//                    ))}

//                 </div>

//              </div>

//           </div>

//         </section>



//         {/* --- 2. HIGHLIGHTED CHAT CONSOLE --- */}

//         <div className="max-w-4xl mx-auto relative group">

//           {/* External Chat Glow */}

//           <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-[3.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>

          

//           <div className="relative bg-white/40 backdrop-blur-2xl border border-white rounded-[3rem] h-[650px] flex flex-col shadow-2xl overflow-hidden">

            

//             {/* Header / Suggestions */}

//             <div className="p-6 border-b border-gray-100/50 flex items-center justify-between">

//                <div className="flex items-center gap-3">

//                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>

//                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">AI Concierge Online</span>

//                </div>

//                <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-[50%]">

//                  {["Vamana", "Basti", "Nasya"].map(t => (

//                    <span key={t} className="px-3 py-1 bg-primary/5 text-primary text-[9px] rounded-full font-bold">#{t}</span>

//                  ))}

//                </div>

//             </div>



//             {/* Scrollable Conversation */}

//             <div className="flex-1 overflow-y-auto p-10 space-y-8 no-scrollbar">

//               {conversationHistory.length === 0 ? (

//                 <div className="h-full flex flex-col items-center justify-center text-center space-y-6">

//                   <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-3xl animate-bounce-slow">💬</div>

//                   <p className="text-2xl font-serif italic text-gray-300">"I'd like to book a Nasya session tomorrow..."</p>

//                 </div>

//               ) : (

//                 conversationHistory.map((msg) => (

//                   <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>

//                     <div className={`max-w-[80%] p-8 rounded-[2.5rem] ${

//                       msg.isUser 

//                       ? 'bg-primary text-white shadow-[0_20px_40px_-10px_rgba(var(--primary-rgb),0.3)] rounded-tr-none' 

//                       : 'bg-white shadow-sm border border-gray-100 rounded-tl-none text-gray-800'

//                     }`}>

//                       <p className="text-sm md:text-base font-light leading-relaxed">{msg.message}</p>

//                       <span className="text-[9px] mt-4 block opacity-40 font-bold tracking-tighter uppercase">

//                         {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}

//                       </span>

//                     </div>

//                   </div>

//                 ))

//               )}

//               <div ref={chatEndRef} />

//             </div>



//             {/* Input Dashboard */}

//             <div className="p-8 bg-white/60 border-t border-gray-100">

//                <div className="relative group/input">

//                   <textarea

//                     value={input}

//                     onChange={(e) => setInput(e.target.value)}

//                     onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleInputSubmit())}

//                     placeholder="Tell me what you need..."

//                     className="w-full bg-white border border-gray-100 rounded-[2rem] p-6 pr-20 text-sm shadow-inner focus:ring-4 focus:ring-primary/5 transition-all outline-none resize-none"

//                     rows="1"

//                   />

//                   <div className="absolute right-3 bottom-3 flex gap-2">

//                     {showConfirmation ? (

//                       <button 

//                         onClick={() => navigate('/my-appointments')} // Logic handled in original code

//                         className="px-6 py-3 bg-emerald-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200"

//                       >

//                         Finalize

//                       </button>

//                     ) : (

//                       <button 

//                         onClick={handleInputSubmit}

//                         disabled={!input.trim()}

//                         className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 transition-all disabled:opacity-20"

//                       >

//                         →

//                       </button>

//                     )}

//                   </div>

//                </div>

//             </div>

//           </div>

//         </div>



//       </main>



//       <style jsx>{`

//         .no-scrollbar::-webkit-scrollbar { display: none; }

//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

//         .font-serif { font-family: 'Playfair Display', serif; }

//         @keyframes bounce-slow {

//           0%, 100% { transform: translateY(0); }

//           50% { transform: translateY(-10px); }

//         }

//         .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }

//       `}</style>

//     </div>

//   );

// };



// export default QuickBooking; 



import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ModernHeader from '../components/ui/Header';
import Button from '../components/ui/Button';
import { AppContext } from '../context/AppContext';
import { enhancedParseBookingRequest, generateFollowUpQuestion } from '../utils/enhancedBookingParser';
import { toast } from 'react-toastify';

const QuickBooking = () => {
  const [input, setInput] = useState('');
  const [parsedData, setParsedData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const chatEndRef = useRef(null);
  
  const { token, userData, setUserData, setToken, backendUrl } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationHistory]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserData(false);
    setToken('');
    navigate('/');
  };

  const addToConversation = (message, isUser = true, data = null) => {
    const newMessage = { id: Date.now(), message, isUser, timestamp: new Date(), data };
    setConversationHistory(prev => [...prev, newMessage]);
  };

  const handleInputSubmit = async () => {
    if (!input.trim() || !token) return;
    setIsProcessing(true);
    addToConversation(input, true);
    
    try {
      const parsed = await enhancedParseBookingRequest(input, parsedData);
      let mergedData = { ...parsed };
      
      if (mergedData.missingFields?.length > 0) {
        const followUp = generateFollowUpQuestion(mergedData.missingFields);
        addToConversation(followUp, false, mergedData);
        setParsedData(mergedData);
      } else {
        setShowConfirmation(true);
        addToConversation("I've prepared your booking. Shall we finalize it?", false, mergedData);
        setParsedData(mergedData);
      }
    } catch (error) {
      addToConversation("I'm having trouble parsing that. Try: 'Book Vamana therapy for tomorrow.'", false);
    }
    setInput('');
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 overflow-x-hidden">
      <ModernHeader
        userRole="patient"
        isAuthenticated={!!token}
        userName={userData?.name || "User"} 
        onLogout={handleLogout}
      />
      
      <main className="pt-28 pb-20 relative px-6 lg:px-16">
        
        {/* --- 1. DYNAMIC 'HOW IT WORKS' HERO SECTION (Unchanged) --- */}
        <section className="max-w-7xl mx-auto mb-20">
          <div className="bg-gradient-to-br from-[#f3f0eb] to-[#FDFBF9] rounded-[4rem] p-12 lg:p-20 border border-white shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-20"></div>
             <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                <div className="space-y-8">
                  <span className="text-xs font-bold tracking-[0.4em] text-primary uppercase">Your Journey</span>
                  <h2 className="text-5xl lg:text-7xl font-serif italic leading-none text-gray-900">
                    Booking Made <br />
                    <span className="text-primary not-italic font-light">Playful.</span>
                  </h2>
                  <p className="text-gray-500 text-lg font-light leading-relaxed max-w-md">
                    Skip the forms. Talk to our AI like a friend. We've simplified the ancient path to healing for the modern world.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                   {[
                     { step: "01", title: "Describe", desc: "Just say what you need in plain English.", color: "bg-primary" },
                     { step: "02", title: "Refine", desc: "I'll highlight what I've found instantly.", color: "bg-accent" },
                     { step: "03", title: "Confirm", desc: "One click to secure your sacred session.", color: "bg-secondary" },
                     { step: "04", title: "Heal", desc: "Relax. Your confirmation is on its way.", color: "bg-emerald-500" }
                   ].map((item, i) => (
                     <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group">
                        <div className={`w-10 h-10 rounded-full ${item.color} text-white flex items-center justify-center text-[10px] font-bold mb-6 group-hover:scale-110 transition-transform`}>
                          {item.step}
                        </div>
                        <h4 className="text-xl font-serif italic mb-2">{item.title}</h4>
                        <p className="text-xs text-gray-400 font-light leading-relaxed">{item.desc}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </section>

        {/* --- 2. HIGHLIGHTED CHAT CONSOLE --- */}
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400/20 via-orange-400/20 to-primary/20 rounded-[3.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
          
          <div className="relative bg-white/40 backdrop-blur-3xl border border-white rounded-[3rem] h-[650px] flex flex-col shadow-2xl overflow-hidden">
            
            <div className="p-6 border-b border-gray-100/50 flex items-center justify-between bg-white/20">
               <div className="flex items-center gap-3">
                 <div className="relative w-2 h-2">
                    <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-2 h-2 bg-emerald-500 rounded-full"></div>
                 </div>
                 <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-emerald-800/60">Concierge Active</span>
               </div>
               <div className="flex gap-2">
                 {["Purity", "Lineage", "Peace"].map(tag => (
                   <span key={tag} className="px-3 py-1 bg-white/50 text-[9px] font-bold text-gray-400 rounded-full border border-white/50">{tag}</span>
                 ))}
               </div>
            </div>

            {/* --- MODIFIED WAITING AREA --- */}
            <div className="flex-1 overflow-y-auto p-10 space-y-8 no-scrollbar relative">
              {conversationHistory.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
                  
                  {/* Layered Animated Backgrounds */}
                  <div className="absolute w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] animate-pulse"></div>
                  <div className="absolute w-[200px] h-[200px] bg-accent/10 rounded-full blur-[60px] animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
                  
                  {/* Floating Particles Field */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                      <div 
                        key={i}
                        className="absolute w-1.5 h-1.5 bg-emerald-300 rounded-full opacity-30 animate-float-particle"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                          animationDelay: `${i * 1.2}s`,
                          animationDuration: `${12 + Math.random() * 6}s`
                        }}
                      />
                    ))}
                  </div>

                  {/* Central Visual */}
                  <div className="relative z-10">
                    <div className="w-32 h-32 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center text-5xl relative overflow-hidden animate-float">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5"></div>
                        <span className="relative z-10">🍃</span>
                    </div>
                    
                    <div className="mt-10 space-y-4">
                      <h3 className="text-3xl font-serif italic text-gray-900">
                        Your <span className="text-primary not-italic font-light">Wellness</span> Awaits
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-emerald-900/30">
                        Tell me what you need below
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                conversationHistory.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                    <div className={`max-w-[80%] p-8 rounded-[2.8rem] ${
                      msg.isUser 
                      ? 'bg-primary text-white shadow-xl rounded-tr-none' 
                      : 'bg-white shadow-sm border border-emerald-50 rounded-tl-none text-gray-800'
                    }`}>
                      <p className="text-sm md:text-base font-light leading-relaxed">{msg.message}</p>
                      <span className="text-[9px] mt-4 block opacity-40 font-bold tracking-widest uppercase">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))
              )}
              <div ref={chatEndRef} />
            </div>

            {/* --- HIGHLIGHTED INPUT DASHBOARD --- */}
            <div className="p-8 bg-emerald-50/20 border-t border-emerald-100 backdrop-blur-sm">
               <div className="relative group/input">
                  {/* Subtle Glow Background for Input */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-[2.5rem] blur-xl opacity-0 group-focus-within/input:opacity-100 transition-opacity duration-500"></div>
                  
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleInputSubmit())}
                    placeholder="Tell me what you need..."
                    className="relative z-10 w-full bg-white border-2 border-transparent focus:border-primary/20 rounded-[2rem] p-6 pr-20 text-sm shadow-xl focus:shadow-2xl transition-all outline-none resize-none placeholder:italic placeholder:text-gray-300"
                    rows="1"
                  />
                  <div className="absolute right-3 bottom-3 flex gap-2 z-20">
                    {showConfirmation ? (
                      <button 
                        onClick={() => navigate('/my-appointments')}
                        className="px-6 py-3 bg-emerald-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200"
                      >
                        Finalize
                      </button>
                    ) : (
                      <button 
                        onClick={handleInputSubmit}
                        disabled={!input.trim()}
                        className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 transition-all disabled:opacity-20"
                      >
                        →
                      </button>
                    )}
                  </div>
               </div>
            </div>
          </div>
        </div>

      </main>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .font-serif { font-family: 'Playfair Display', serif; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }

        @keyframes float-particle {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(25px, -40px); }
          66% { transform: translate(-15px, 15px); }
        }
        .animate-float-particle { animation: float-particle linear infinite; }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default QuickBooking;