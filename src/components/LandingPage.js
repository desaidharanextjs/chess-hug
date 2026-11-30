"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from 'next/image';
import { FaCheck, FaShieldAlt, FaCrown, FaFire } from "react-icons/fa";
import { FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import { PiMicrosoftTeamsLogo } from "react-icons/pi";
import { MdEmail, MdOutlineTimer, MdWarning } from "react-icons/md";

import { useDispatch, useSelector } from "react-redux";
import { fetchDomains, trackVisit, fetchCaptcha, submitInquiry } from "@/redux/LandingSlice";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LandingPage() {
    const dispatch = useDispatch();
    const {
        domains,
        loading,
        captchaData,
        inquiryLoading,
        captchaLoading,
    } = useSelector((state) => state.landing);
    const router = useRouter();
    const [selectedDomain, setSelectedDomain] = useState(null);

    const [captchaInput, setCaptchaInput] = useState("");
    const [showCookieBanner, setShowCookieBanner] = useState(true);   // ← Cookie Banner State
    const sliderRef = useRef(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });


    useEffect(() => {
        dispatch(fetchDomains());
        dispatch(fetchCaptcha());
    }, [dispatch]);

    // useEffect(() => {
    //     if (domains.length > 0) {
    //         setSelectedDomain(domains[0]);
    //     }
    // }, [domains]);

    useEffect(() => {
        if (domains.length > 0) {
            const chesshugDomain = domains.find(
                (d) => d.name.toLowerCase() === "chesshug.com"
            );

            if (chesshugDomain) {
                setSelectedDomain(chesshugDomain);
            }
        }
    }, [domains]);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };



    // ==================== CLICK BASED VISIT TRACKING ====================
    useEffect(() => {
        let lastClickTime = 0;

        const handleAnyClick = (e) => {
            const now = Date.now();

            if (now - lastClickTime < 1000) return;
            lastClickTime = now;

            let clickType = "general-click";

            if (e.target.closest('a')) clickType = "link-click";
            else if (e.target.closest('button')) clickType = "button-click";
            else if (e.target.closest('.cursor-pointer')) clickType = "domain-card-click";

            // Track Visit API call
            dispatch(trackVisit(clickType))
                .unwrap()
                .then(() => {
                    console.log(`✅ Visit counted on ${clickType}`);
                })
                .catch((err) => {
                    if (err?.message !== "Already counted") {
                        console.log("Visit track skipped:", err);
                    }
                });
        };

        document.addEventListener('click', handleAnyClick);

        return () => {
            document.removeEventListener('click', handleAnyClick);
        };
    }, [dispatch]);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!captchaInput) {
            alert("Enter captcha");
            return;
        }

        const payload = {
            name: formData.name,
            email: formData.email,
            message: formData.message || formData.subject,
            subject: formData.subject,
            interestedDomain: selectedDomain?.name || "General",
            answer: captchaInput,
        };

        try {
            const res = await dispatch(submitInquiry(payload)).unwrap();

            toast.success(res.message || "Message sent successfully 🎉");
            setFormData({ name: "", email: "", subject: "", message: "" });
            setCaptchaInput("");
            dispatch(fetchCaptcha());

            // ✅ REDIRECT (thoda delay for UX)
            setTimeout(() => {
                router.push("/thankyou");
            }, 1500);

        } catch (err) {
            toast.error(err?.error || err?.message || "Something went wrong ❌");
            setCaptchaInput("");
            dispatch(fetchCaptcha());
        }
    };

    const scrollLeft = () => {
        sliderRef.current?.scrollBy({
            left: -sliderRef.current.offsetWidth,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        sliderRef.current?.scrollBy({
            left: sliderRef.current.offsetWidth,
            behavior: "smooth",
        });
    };
    const handleDomainClick = (domainName) => {
        let url = domainName;

        // agar http/https nahi hai to add karo
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "https://" + url;
        }

        window.open(url, "_blank"); // new tab me open
    };


    const acceptCookies = () => {
        setShowCookieBanner(false);
        localStorage.setItem("cookieConsent", "accepted");
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center text-xl">Loading domains...</div>;
    }
    return (
        <div className="relative min-h-screen w-full flex flex-col font-sans">

            {/* ==================== HERO SECTION — Dark + Gold (Already Black & Gold) ==================== */}
            <div className="relative w-full h-screen min-h-[100dvh] bg-black border-b-2 border-yellow-500/40 overflow-hidden flex items-center">

                {/* Subtle chess pattern background */}
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `repeating-conic-gradient(#D4AF37 0% 25%, transparent 0% 50%)`,
                        backgroundSize: "40px 40px"
                    }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full text-center">

                    <div className="flex items-center justify-center gap-3 mb-5">
                        <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500/60" />
                        <FaCrown className="text-yellow-400" size={18} />
                        <span className="text-yellow-400 text-xs font-bold uppercase tracking-[0.35em]">Premium Chess Domains</span>
                        <FaCrown className="text-yellow-400" size={18} />
                        <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500/60" />
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 leading-tight tracking-tight">
                        Premium Chess Domains
                        <br />
                        <span className="text-yellow-400">For Sale</span>
                    </h1>

                    <p className="text-gray-300 text-lg md:text-2xl mb-4 max-w-2xl mx-auto leading-relaxed font-light">
                        Own a powerful brand before your competitors do.
                    </p>
                    <p className="text-yellow-400/80 text-sm md:text-base mb-8 font-medium">
                        ⚠️ Once sold, this domain cannot be reclaimed — ever.
                    </p>

                    <div className="flex items-center justify-center mb-10">
                        <div className="inline-flex items-center gap-2 bg-red-900/40 border border-red-500/50 rounded-full px-6 py-2.5">
                            <FaFire className="text-red-400" size={14} />
                            <span className="text-red-300 text-xs font-bold uppercase tracking-[0.2em]">First Come, First Serve — Limited Domains Available</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi&type=phone_number&app_absent=0">
                            <button
                                onClick={() => {
                                    document.getElementById("make-offer")?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                    });
                                }}
                                className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-extrabold px-10 py-4 rounded-xl text-sm uppercase tracking-widest transition-all shadow-xl shadow-yellow-400/20 hover:shadow-yellow-400/40 hover:scale-105"
                            >
                                Make an Offer
                            </button>
                        </a>
                        {/* <a href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi&type=phone_number&app_absent=0">
                            <button className="bg-transparent border-2 border-yellow-400/70 text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 font-bold px-10 py-4 rounded-xl text-sm uppercase tracking-widest transition-all">
                                Contact Owner
                            </button>
                        </a> */}
                    </div>
                </div>
            </div>

            {/* ==================== MAIN WHITE SECTION — CHANGED TO BLACK & GOLD ==================== */}
            <div id="make-offer" className="relative min-h-screen w-full bg-black text-white flex flex-col">

                {/* Dark Background Overlay (replaced light image) */}
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

                <div className="relative z-10 flex-1 flex items-center justify-center">
                    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-10 py-10">

                        {/* LEFT SIDE — Updated for Black & Gold Theme */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center text-left mt-8 md:mt-0">

                            {/* Featured Domain Label */}
                            <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/40 rounded-full px-3 py-1 mb-3 w-fit">
                                <FaCrown className="text-yellow-500" size={11} />
                                <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Featured Domain</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl text-yellow-400 font-semibold mb-2">For Sale!</h2>
                            <h3 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-white mb-4">
                                chesshug.com
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base font-normal leading-relaxed mb-6">
                                A premium chess domain — memorable, powerful, and ready to be the face of your brand in the global chess market
                            </p>

                            {/*  features */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-6 text-sm text-gray-300">
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-sm"><FaCheck /></span>
                                    Free Domain Registration
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-sm"><FaCheck /></span>
                                    Free Security Suite
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-sm"><FaCheck /></span>
                                    Strong Keywords
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-sm"><FaCheck /></span>
                                    Quality Rankings
                                </div>

                            </div>

                            {/* Urgency Box — Updated colors */}
                            <div className="flex items-start gap-2 bg-amber-950/60 border border-amber-500/30 rounded-lg px-4 py-3 mb-6">
                                <MdOutlineTimer className="text-amber-400 mt-0.5 flex-shrink-0" size={18} />
                                <p className="text-amber-300 text-sm font-medium">
                                    <span className="font-bold">First come, first serve.</span> Once this domain is sold, it cannot be reclaimed by anyone — including you.
                                </p>
                            </div>

                            <p className="text-lg font-semibold text-white mb-4">
                                Don't waste your time! make an offer
                            </p>

                            {/* Premium Price */}
                            <div className="flex items-center gap-3 mb-5 flex-wrap">

                                <h1 className="text-3xl md:text-3xl font-bold text-white">Current Offer:</h1>
                                <h2 className="text-3xl md:text-3xl font-bold text-yellow-400 underline decoration-2 underline-offset-4 border-b-2 border-yellow-400 pb-1">
                                    {selectedDomain?.price ? `$${selectedDomain.price}` : "Loading..."}
                                </h2>
                                <span className="bg-yellow-400 text-black text-xs font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wide shadow-sm">
                                    Premium
                                </span>
                            </div>

                            {/* Social Icons */}
                            <div>
                                <p className="text-sm text-yellow-400/80 uppercase tracking-wider mb-4">
                                    LET'S CONNECT
                                </p>

                                <div className="flex gap-5">

                                    <a href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">
                                        <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-white cursor-pointer hover:scale-110 hover:shadow-lg transition-all">
                                            <FaWhatsapp size={24} />
                                        </div>
                                    </a>

                                    <a href="https://teams.live.com/l/invite/FEAoA4cB1_xDHx_cQs?v=g1" target="_blank" rel="noopener noreferrer">
                                        <div className="w-12 h-12 rounded-full bg-[#6264A7] flex items-center justify-center text-white cursor-pointer hover:scale-110 hover:shadow-lg transition-all">
                                            <PiMicrosoftTeamsLogo size={24} />
                                        </div>
                                    </a>

                                    <a href="mailto:chiragpanchal.mscit@gmail.com">
                                        <div className="w-12 h-12 rounded-full bg-[#FACC15] flex items-center justify-center text-white cursor-pointer hover:scale-110 hover:shadow-lg transition-all">
                                            <AiOutlineMail size={22} />
                                        </div>
                                    </a>

                                    <a href="https://www.linkedin.com/in/chirag-panchal/" target="_blank" rel="noopener noreferrer">
                                        <div className="w-12 h-12 rounded-full bg-[#0077b5] flex items-center justify-center text-white cursor-pointer hover:scale-110 hover:shadow-lg transition-all">
                                            <FaLinkedinIn size={22} />
                                        </div>
                                    </a>

                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE FORM — Updated for Black & Gold */}
                        <div className="w-full md:w-1/2 max-w-[460px] flex flex-col justify-center">

                            <div className="bg-zinc-950/95 backdrop-blur-sm rounded-xl shadow-2xl p-4 md:p-6 border border-yellow-500/20">
                                {/* Header */}
                                <div className="text-center mb-6">
                                    <h3 className="text-xl md:text-2xl font-semibold text-yellow-400 mb-2">
                                        Make an Offer
                                    </h3>

                                    {/* <p className="text-xs md:text-sm text-gray-400">
                                        Interested in this domain? Contact us directly
                                        to discuss your offer.
                                    </p> */}

                                    <div className="flex items-center justify-center gap-1.5 mt-4 bg-amber-950/70 border border-amber-500/30 rounded-lg py-3 px-3">
                                        <MdWarning
                                            className="text-amber-400 flex-shrink-0"
                                            size={16}
                                        />
                                        <p className="text-amber-300 text-xs md:text-sm font-semibold">
                                            Serious buyers only — We respond within 24 hours
                                        </p>
                                    </div>
                                </div>

                                {/* Contact Buttons */}
                                <div className="space-y-4"> 
                                    {/* WhatsApp Button */}
                                    <a
                                        href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi+I+am+interested+in+buying+a+chess+domain&type=phone_number&app_absent=0"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full py-4 px-5 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold text-base md:text-lg transition-all duration-200 shadow-lg"
                                    >
                                        <FaWhatsapp size={26} />
                                        Make an Offer on WhatsApp
                                    </a>

                                    {/* Email Button */}
                                    <a
                                       href="mailto:chiragpanchal.mscit@gmail.com"
                                        className="flex items-center justify-center gap-3 w-full py-4 px-5 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-black font-semibold text-base md:text-lg transition-all duration-200 shadow-lg"
                                    >
                                        <MdEmail size={26} />
                                        Make an Offer via Email
                                    </a>
                                </div>
                            </div>                                                                                                                                                                  
                            <div className="text-right mt-4 text-xs md:text-sm text-gray-400 font-medium">
                                © 2026 Domania. Design by Themesdesign
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM SLIDER — Updated for Black & Gold */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-10">
                    <p className="text-sm text-yellow-400/80 uppercase mb-3 tracking-widest">Available Domains</p>
                    <div className="relative">
                        <button onClick={scrollLeft} className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 p-1 bg-zinc-900 border border-yellow-500/30 shadow-md rounded-full hover:scale-110 transition">
                            <FiChevronLeft size={20} className="text-white" />
                        </button>
                        <button onClick={scrollRight} className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 p-1 bg-zinc-900 border border-yellow-500/30 shadow-md rounded-full hover:scale-110 transition">
                            <FiChevronRight size={20} className="text-white" />
                        </button>

                        <div ref={sliderRef} className="flex overflow-x-auto scroll-smooth scrollbar-hide">
                            {domains
                                .filter((item) => item.name.toLowerCase() !== "chesshug.com")
                                .map((item, index) => (
                                    <div key={index} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0 px-2">
                                        <div
                                            onClick={() => handleDomainClick(item.name)}
                                            className={`cursor-pointer bg-zinc-950 rounded-xl shadow-md p-4 border transition text-center
    ${selectedDomain?.name === item.name ? "border-yellow-400" : "border-zinc-700"}`}
                                        >
                                            <div className="w-full h-32 relative mb-3">
                                                <Image
                                                    src={item.img || "/images/chess.png"}
                                                    alt={item.name}
                                                    fill
                                                    className="object-contain rounded-md"
                                                />
                                            </div>

                                            <h4 className="text-lg md:text-xl font-bold text-white truncate">
                                                {item.name}
                                            </h4>

                                            <div className="flex items-center justify-center gap-2 mt-2">
                                                <p className="text-yellow-400 font-bold text-base">
                                                    ${item.price}
                                                </p>
                                                <span className="bg-yellow-400 text-black text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wide">
                                                    Premium
                                                </span>
                                            </div>

                                            <p className="text-red-400 text-[10px] font-semibold mt-1">
                                                ⚡ First Come First Serve
                                            </p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ==================== TRUST SECTION — Already Black & Gold ==================== */}
            <div className="w-full bg-black border-t-2 border-yellow-500/30 py-10 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-center gap-3 mb-7">
                        <div className="h-px flex-1 max-w-[80px] bg-yellow-500/30" />
                        <FaShieldAlt className="text-yellow-400" size={15} />
                        <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em]">Also Listed On Trusted Marketplaces</p>
                        <FaShieldAlt className="text-yellow-400" size={15} />
                        <div className="h-px flex-1 max-w-[80px] bg-yellow-500/30" />
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-5 md:gap-10">
                        {[
                            { name: "Afternic.com", url: "https://afternic.com", tagline: "Global Network" },
                            { name: "Sedo.com", url: "https://sedo.com", tagline: "18M+ Domains" },
                            { name: "Daaz.com", url: "https://daaz.com", tagline: "Fast Transfer" },
                        ].map((market) => (
                            <a key={market.name} href={market.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                                <div className="bg-[#0f0f0f] border border-yellow-500/25 group-hover:border-yellow-400 rounded-xl px-7 py-3.5 transition-all flex items-center gap-2 group-hover:bg-[#1a1600]">
                                    <span className="text-white font-bold text-sm group-hover:text-yellow-400 transition-colors">{market.name}</span>
                                    <FiExternalLink size={11} className="text-gray-600 group-hover:text-yellow-400 transition-colors" />
                                </div>
                                <span className="text-gray-400 text-[10px] mt-1.5 font-medium">{market.tagline}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* ==================== USE CASE SECTION — Kept Dark (fits Black & Gold) ==================== */}
            <div className="w-full bg-gradient-to-b from-[#080808] to-[#0f0c02] py-14 px-6 border-t border-yellow-500/10">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-px w-12 bg-yellow-500/40" />
                            <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.35em]">Who Is This For?</p>
                            <div className="h-px w-12 bg-yellow-500/40" />
                        </div>
                        <h2 className="text-white text-3xl md:text-5xl font-extrabold leading-tight">
                            Perfect For These{" "}
                            <span className="text-yellow-400">Use Cases</span>
                        </h2>
                        <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
                            Built for visionaries — chess builders, brand founders, and digital creators.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {[
                            {
                                image: "/images/mobile-app.gif",
                                title: "Apps",
                                desc: "Mobile & web chess apps"
                            },
                            {
                                image: "/images/website-image-search.gif",
                                title: "AI Platforms",
                                desc: "Chess AI & training tools"
                            },
                            {
                                image: "/images/graduate.gif",
                                title: "Coaching",
                                desc: "Online coaching businesses"
                            },
                            {
                                image: "/images/rocket.gif",
                                title: "Gaming Startups",
                                desc: "Competitive chess gaming brands"
                            },
                            {
                                image: "/images/video-player.gif",
                                title: "YouTube Brands",
                                desc: "Chess channels & content creators"
                            },
                        ].map((usecase) => (
                            <div key={usecase.title} className="bg-[#0f0f0f] border border-yellow-500/15 hover:border-yellow-400/50 rounded-2xl p-5 text-center transition-all group hover:bg-[#141200] cursor-default">
                                <div className="relative mx-auto h-20 w-20 mb-4 overflow-hidden rounded-2xl  group-hover:border-yellow-400/50 transition-all">
                                    <Image
                                        src={usecase.image}
                                        alt={usecase.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <h4 className="text-white font-bold text-sm mb-1.5 group-hover:text-yellow-400 transition-colors">{usecase.title}</h4>
                                <p className="text-gray-500 text-xs leading-relaxed">{usecase.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ==================== CONTACT SECTION — Already Black & Gold ==================== */}
            <div className="w-full bg-black py-14 px-6 border-t border-yellow-500/20">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-12 bg-yellow-500/40" />
                        <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.35em]">Get In Touch</p>
                        <div className="h-px w-12 bg-yellow-500/40" />
                    </div>
                    <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-3 leading-tight">
                        Ready to Own <span className="text-yellow-400">This Domain?</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base mb-2">
                        Reach out directly.{" "}
                        <span className="text-amber-400 font-semibold">Serious buyers only.</span>
                    </p>
                    <p className="text-gray-600 text-xs mb-10">
                        We respond within 24 hours. Once sold — the domain cannot be reclaimed by anyone.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <a href="mailto:chiragpanchal.mscit@gmail.com" className="group">
                            <div className="bg-[#0f0f0f] border border-yellow-500/20 group-hover:border-yellow-400/60 group-hover:bg-[#141200] rounded-2xl p-7 transition-all text-left flex items-center gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400/20 transition-all">
                                    <AiOutlineMail size={24} className="text-yellow-400" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-1 font-semibold">Email Us</p>
                                    <p className="text-white font-bold text-sm group-hover:text-yellow-400 transition-colors break-all leading-relaxed">
                                        chiragpanchal.mscit@gmail.com
                                    </p>
                                </div>
                            </div>
                        </a>

                        <a href="https://api.whatsapp.com/send/?phone=918866564279&text=Hi+I+am+interested+in+buying+a+chess+domain&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="group">
                            <div className="bg-[#0f0f0f] border border-yellow-500/20 group-hover:border-[#25D366]/60 group-hover:bg-[#001a0a] rounded-2xl p-7 transition-all text-left flex items-center gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/20 transition-all">
                                    <FaWhatsapp size={24} className="text-[#25D366]" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-1 font-semibold">WhatsApp</p>
                                    <p className="text-white font-bold text-sm group-hover:text-[#25D366] transition-colors">+91 88665 64279</p>
                                    <p className="text-gray-600 text-xs mt-0.5">Quick response guaranteed</p>
                                </div>
                            </div>
                        </a>
                    </div>

                    <p className="text-gray-700 text-xs">
                        🔒 Secure domain transfer via escrow. Safe &amp; fully transparent process.
                    </p>
                </div>
            </div>

        </div>
    );
}
