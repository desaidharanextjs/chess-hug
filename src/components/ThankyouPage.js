// "use client";
// import React from "react";
// import { FaCheck, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
// import { PiMicrosoftTeamsLogo } from "react-icons/pi";
// import { AiOutlineMail } from "react-icons/ai";

// export default function ThankyouPage() {
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-[#f5f7fb] px-4">

//             <div className="w-full max-w-5xl text-center">

//                 {/* ✅ ICON */}
//                 <div className="flex justify-center mb-4">
//                     <div className="w-16 h-16 rounded-full bg-[#00B700] flex items-center justify-center">
//                         <FaCheck className="text-white text-4xl" />
//                     </div>
//                 </div>

//                 {/* ✅ TITLE */}
//                 <h2 className="text-3xl font-bold text-[#1E3547] mb-2">
//                     Thank You!
//                 </h2>

//                 {/* ✅ SUBTEXT */}
//                 <p className="text-base text-gray-500 mb-6">
//                     Your Request Has Been Submitted Successfully. We'll Review It <br />
//                     And Get Back To You Shortly.
//                 </p>



//                 {/* ✅ CONTACT CARDS */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

//                     {/* WHATSAPP */}
//                     <a
//                         href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi&type=phone_number&app_absent=0"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                     >
//                         <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
//                             <p className="text-sm text-[#1E3547] mb-4">
//                                 Contact Us On Whatsapp
//                             </p>
//                             <button className="flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-medium px-4 py-2 rounded-full mx-auto">
//                                 <FaWhatsapp size={20} /> SEND MESSAGE
//                             </button>
//                         </div>
//                     </a>

//                     {/* TEAMS */}
//                     <a
//                         href="https://teams.live.com/l/invite/FEAoA4cB1_xDHx_cQs?v=g1"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                     >
//                         <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
//                             <p className="text-sm text-[#1E3547] mb-4">
//                                 Contact Us On Teams
//                             </p>
//                             <button className="flex items-center justify-center gap-2 bg-[#4D56C4] text-white text-xs font-medium px-4 py-2 rounded-full mx-auto">
//                                 <PiMicrosoftTeamsLogo size={20} /> SEND MESSAGE
//                             </button>
//                         </div>
//                     </a>

//                     {/* EMAIL */}
//                     <a
//                         href="chiragpanchal.mscit@gmail.com"
//                         className="block"
//                     >
//                         <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
//                             <p className="text-sm text-[#1E3547] mb-4">
//                                 Contact Us On Email
//                             </p>
//                             <button className="flex items-center justify-center gap-2 bg-[#F6C000] text-white text-xs font-medium px-4 py-2 rounded-full mx-auto">
//                                 <AiOutlineMail size={20} /> SEND MESSAGE
//                             </button>
//                         </div>
//                     </a>

//                     {/* LINKEDIN */}
//                     <a
//                         href="https://www.linkedin.com/in/chirag-panchal/"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                     >
//                         <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
//                             <p className="text-sm text-[#1E3547] mb-4">
//                                 Contact Us On LinkedIn
//                             </p>
//                             <button className="flex items-center justify-center gap-2 bg-[#0B63BD] text-white text-xs font-medium px-4 py-2 rounded-full mx-auto">
//                                 <FaLinkedinIn size={20} /> SEND MESSAGE
//                             </button>
//                         </div>
//                     </a>

//                 </div>

//             </div>
//         </div>
//     );
// }

"use client";

import React from "react";
import { FaCheck, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { PiMicrosoftTeamsLogo } from "react-icons/pi";
import { AiOutlineMail } from "react-icons/ai";
import { FaCrown, FaFire } from "react-icons/fa";
import Link from "next/link";

export default function ThankyouPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans overflow-hidden">

            {/* ==================== HERO THANK YOU SECTION — Matching Landing Page (Black + Gold) ==================== */}
            <div className="relative w-full bg-black border-b-2 border-yellow-500/40 overflow-hidden py-20">
                {/* Subtle chess pattern background */}
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `repeating-conic-gradient(#D4AF37 0% 25%, transparent 0% 50%)`,
                        backgroundSize: "40px 40px"
                    }}
                />

                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500/60" />
                        <FaCrown className="text-yellow-400" size={22} />
                        <span className="text-yellow-400 text-xs font-bold uppercase tracking-[0.35em]">Premium Chess Domains</span>
                        <FaCrown className="text-yellow-400" size={22} />
                        <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500/60" />
                    </div>

                    {/* Success Icon */}
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-2xl shadow-yellow-500/30">
                            <FaCheck className="text-black text-6xl" />
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
                        Thank You!
                    </h1>

                    <p className="text-2xl text-yellow-400 font-medium mb-3">
                        Your message has been received successfully
                    </p>

                    <p className="text-gray-300 text-lg max-w-lg mx-auto leading-relaxed">
                        We have received your inquiry for the premium chess domain.<br />
                        Our team will review it and get back to you within <span className="text-yellow-400 font-semibold">24 hours</span>.
                    </p>

                    {/* <div className="flex items-center justify-center gap-2 mt-10">
                        <div className="inline-flex items-center gap-2 bg-red-900/40 border border-red-500/50 rounded-full px-6 py-2.5">
                            <FaFire className="text-red-400" size={16} />
                            <span className="text-red-300 text-xs font-bold uppercase tracking-[0.2em]">
                                First Come, First Serve — Limited Domains
                            </span>
                        </div>
                    </div> */}
                </div>
            </div>

            {/* ==================== MAIN CONTENT — Black & Gold Theme ==================== */}
            <div className="relative bg-black pb-20">
                <div className="max-w-5xl mx-auto px-6 mt-10">

                    {/* Contact Options — Matching Landing Style */}
                    <h3 className="text-yellow-400 text-center text-sm font-bold uppercase tracking-[0.3em] mb-8">
                        QUICK CONTACT OPTIONS
                    </h3>

                    {/* CONTACT OPTIONS — Compact Single Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {/* WHATSAPP */}
                        <a
                            href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi%2C%20I%20just%20submitted%20an%20inquiry%20for%20a%20chess%20domain%20and%20would%20like%20to%20follow%20up&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="bg-zinc-950 border border-[#25D366]/30 hover:border-[#25D366] rounded-2xl p-6 transition-all duration-300 group-hover:scale-[1.02] h-full flex flex-col">
                                <div className="flex justify-center mb-5">
                                    <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                                        <FaWhatsapp className="text-[#25D366] text-4xl" />
                                    </div>
                                </div>
                                <h4 className="text-white text-xl font-semibold mb-6 text-center">WhatsApp</h4>

                                <div className="mt-auto">
                                    <button className="w-full bg-[#25D366] hover:bg-[#1EBE5E] text-black font-bold py-3.5 rounded-xl text-sm uppercase tracking-widest transition-all">
                                        SEND MESSAGE
                                    </button>
                                </div>
                            </div>
                        </a>

                        {/* MICROSOFT TEAMS */}
                        <a
                            href="https://teams.live.com/l/invite/FEAoA4cB1_xDHx_cQs?v=g1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="bg-zinc-950 border border-[#6264A7]/30 hover:border-[#6264A7] rounded-2xl p-6 transition-all duration-300 group-hover:scale-[1.02] h-full flex flex-col">
                                <div className="flex justify-center mb-5">
                                    <div className="w-16 h-16 rounded-full bg-[#6264A7]/10 flex items-center justify-center group-hover:bg-[#6264A7]/20 transition-colors">
                                        <PiMicrosoftTeamsLogo className="text-[#6264A7] text-4xl" />
                                    </div>
                                </div>
                                <h4 className="text-white text-xl font-semibold mb-6 text-center">Microsoft Teams</h4>

                                <div className="mt-auto">
                                    <button className="w-full bg-[#6264A7] hover:bg-[#4D56C4] text-white font-bold py-3.5 rounded-xl text-sm uppercase tracking-widest transition-all">
                                        SEND MESSAGE
                                    </button>
                                </div>
                            </div>
                        </a>

                        {/* EMAIL */}
                        <a
                            href="mailto:chiragpanchal.mscit@gmail.com?subject=Follow-up%20on%20Chess%20Domain%20Inquiry"
                            className="group"
                        >
                            <div className="bg-zinc-950 border border-yellow-500/30 hover:border-yellow-400 rounded-2xl p-6 transition-all duration-300 group-hover:scale-[1.02] h-full flex flex-col">
                                <div className="flex justify-center mb-5">
                                    <div className="w-16 h-16 rounded-full bg-yellow-400/10 flex items-center justify-center group-hover:bg-yellow-400/20 transition-colors">
                                        <AiOutlineMail className="text-yellow-400 text-4xl" />
                                    </div>
                                </div>
                                <h4 className="text-white text-xl font-semibold mb-6 text-center">Email Us</h4>

                                <div className="mt-auto">
                                    <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3.5 rounded-xl text-sm uppercase tracking-widest transition-all">
                                        SEND MESSAGE
                                    </button>
                                </div>
                            </div>
                        </a>

                        {/* LINKEDIN */}
                        <a
                            href="https://www.linkedin.com/in/chirag-panchal/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="bg-zinc-950 border border-[#0077b5]/30 hover:border-[#0077b5] rounded-2xl p-6 transition-all duration-300 group-hover:scale-[1.02] h-full flex flex-col">
                                <div className="flex justify-center mb-5">
                                    <div className="w-16 h-16 rounded-full bg-[#0077b5]/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 transition-colors">
                                        <FaLinkedinIn className="text-[#0077b5] text-4xl" />
                                    </div>
                                </div>
                                <h4 className="text-white text-xl font-semibold mb-6 text-center">LinkedIn</h4>

                                <div className="mt-auto">
                                    <button className="w-full bg-[#0077b5] hover:bg-[#005a8c] text-white font-bold py-3.5 rounded-xl text-sm uppercase tracking-widest transition-all">
                                        SEND MESSAGE
                                    </button>
                                </div>
                            </div>
                        </a>

                    </div>

                    {/* Back to Home Button */}
                    <div className="flex justify-center mt-12">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-500/40 hover:border-yellow-400 px-10 py-4 rounded-2xl text-yellow-400 font-semibold text-sm uppercase tracking-widest transition-all hover:scale-105"
                        >
                            ← Back to Premium Chess Domains
                        </Link>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <div className="bg-black border-t border-yellow-500/10 py-8 text-center">
                <p className="text-gray-500 text-sm">
                    © 2026 Domania • Premium Chess Domains
                </p>
                <p className="text-[10px] text-gray-600 mt-1">
                    Design matched with Landing Page • Serious Buyers Only
                </p>
            </div>

        </div>
    );
}