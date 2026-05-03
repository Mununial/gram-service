import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send, Bot, User, Sparkles, Mic, Copy,
    Languages, CheckCircle2, HelpCircle, RefreshCw,
    ThumbsUp, ThumbsDown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'react-toastify';
import { processAgentQuery } from '../services/aiAgent';
import { 
    CloudIcon, 
    TrendingUp, 
    FileCheck, 
    AlertTriangle, 
    ArrowRightCircle, 
    Lightbulb,
    ClipboardList
} from 'lucide-react';

const AIChatbot = () => {
    const { lang } = useLanguage(); // en, hi, mr
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    // 1. Knowledge Base (Inlined for reliability)
    const knowledgeBase = [
        {
            keywords: ['pm kisan', 'pm-kisan', '6000', 'samman nidhi', 'पीएम किसान', 'पीएम-किसान'],
            response: {
                en: "**PM-KISAN Scheme**\n\n✅ **Benefit:** ₹6000/year (3 installments of ₹2000).\n👤 **Eligibility:** All landholding farmer families.\n📄 **Documents:** Aadhaar, Land Record, Bank Passbook.\n🚀 **Status:** Check at pmkisan.gov.in.",
                hi: "**पीएम-किसान योजना**\n\n✅ **लाभ:** ₹6000/वर्ष (₹2000 की 3 किस्तें)।\n👤 **पात्रता:** सभी भूमिधारी किसान परिवार।\n📄 **दस्तावेज:** आधार, जमीन के कागज, बैंक पासबुक।\n🚀 **स्थिति:** pmkisan.gov.in पर चेक करें।",
                od: "**पीएम-किसान योजना**\n\n✅ **लाभ:** ₹६०००/वर्ष (₹२००० च्या ३ हप्त्यांमध्ये).\n👤 **पात्रता:** सर्व जमीनधारक शेतकरी कुटुंबे.\n📄 **कागदपत्रे:** आधार, सातबारा उतारा, बँक पासबुक.\n🚀 **स्थिती:** pmkisan.gov.in वर तपासा."
            }
        },
        {
            keywords: ['cm kisan', 'odisha scheme', 'odisha yojana', 'नमो शेतकरी', 'ଓଡ଼ିଶା योजना'],
            response: {
                en: "**Namo Shetkari Mahasanman Nidhi**\n\n✅ **Benefit:** ₹6,000/year in addition to PM-KISAN (Total ₹12,000).\n👤 **Eligibility:** Farmers registered under PM-KISAN in Odisha.\n🚀 **Status:** Check at mahashetkari.odisha.gov.in.",
                hi: "**नमो शेतकरी महासन्मान निधि**\n\n✅ **लाभ:** पीएम-किसान के अतिरिक्त ₹6,000/वर्ष (कुल ₹12,000)।\n👤 **पात्रता:** ଓଡ଼ିଶା में पीएम-किसान के तहत पंजीकृत किसान।\n🚀 **स्थिति:** mahashetkari.odisha.gov.in पर चेक करें।",
                od: "**नमो शेतकरी महासन्मान निधी**\n\n✅ **लाभ:** पीएम-किसान व्यतिरिक्त ₹६,०००/वर्ष (एकूण ₹१२,०००).\n👤 **पात्रता:** ଓଡ଼ିଶାातील पीएम-किसान अंतर्गत नोंदणीकृत शेतकरी.\n🚀 **स्थिती:** mahashetkari.odisha.gov.in वर तपासा."
            }
        },
        {
            keywords: ['soil', 'soil health', 'testing', 'मिट्टी', 'माती'],
            response: {
                en: "**Soil Health Card**\n\n🧪 Test your soil to know which fertilizer is best.\n📍 Visit nearest Krishi Vigyan Kendra (KVK).\n💰 **Cost:** Free or nominal fee.",
                hi: "**मृदा स्वास्थ्य कार्ड**\n\n🧪 अपनी मिट्टी की जांच कराएं ताकि सही खाद का पता चले।\n📍 नजदीकी कृषि विज्ञान केंद्र (KVK) जाएं।\n💰 **लागत:** मुफ्त या नाममात्र शुल्क।",
                od: "**मृदा आरोग्य पत्रिका**\n\n🧪 तुमच्या मातीची तपासणी करा जेणेकरून कोणते खत सर्वोत्तम आहे हे समजेल.\n📍 जवळच्या कृषी विज्ञान केंद्राला (KVK) भेट द्या.\n💰 **खर्च:** मोफत किंवा नाममात्र शुल्क."
            }
        },
        {
            keywords: ['weather', 'rain', 'monsoon', 'बारिश', 'मौसम', 'पाऊस', 'हवामान'],
            response: {
                en: "☁️ **Weather Update**\n\nPlease verify with IMD.\nGenerally, Monsoon arrives in June. For live updates, check the Dashboard.",
                hi: "☁️ **मौसम अपडेट**\n\nकृपया IMD से जांच करें।\nआमतौर पर मानसून जून में आता है। लाइव अपडेट के लिए डैशबोर्ड देखें।",
                od: "☁️ **हवामान अंदाज**\n\nकृपया IMD सोबत पडताळणी करा.\nसाधारणपणे, ଓଡ଼ିଶାात मान्सून जूनमध्ये येतो. लाईव्ह अपडेट्ससाठी डॅशबोर्ड पहा."
            }
        },
        {
            keywords: ['loan', 'kcc', 'credit', 'लोन', 'कर्ज'],
            response: {
                en: "**Kisan Credit Card (KCC)**\n\n💳 Get loan at 4% interest (with subsidy).\n🏦 Apply at any Nationalized Bank.\n📄 Needs Land Record & Aadhaar.",
                hi: "**किसान क्रेडिट कार्ड (KCC)**\n\n💳 4% ब्याज पर लोन प्राप्त करें (सब्सिडी के साथ)।\n🏦 किसी भी राष्ट्रीयकृत बैंक में आवेदन करें।\n📄 जमीन के कागज और आधार की जरूरत है।",
                od: "**किसान क्रेडिट कार्ड (KCC)**\n\n💳 ४% व्याजाने कर्ज मिळवा (सबसिडीसह).\n🏦 कोणत्याही राष्ट्रीयीकृत बँकेत अर्ज करा.\n📄 शेतीचा उतारा आणि आधार कार्ड आवश्यक."
            }
        }
    ];

    const defaultResponses = {
        en: [
            "I'm not sure about that, but I can help with PM-KISAN, CM-Kisan Odisha, or Soil Testing.",
            "Can you ask in a different way? Try asking 'What is PM-KISAN?'"
        ],
        hi: [
            "मुझे इसके बारे में पक्का नहीं पता, लेकिन मैं पीएम-किसान, ଓଡ଼ିଶା किसान योजना या मिट्टी परीक्षण में मदद कर सकता हूं।",
            "क्या आप अलग तरीके से पूछ सकते हैं? 'पीएम-किसान क्या है' पूछने का प्रयास करें।"
        ],
        od: [
            "मला त्याबद्दल खात्री नाही, परंतु मी पीएम-किसान, नमो शेतकरी योजना किंवा माती परीक्षणाबद्दल मदत करू शकतो.",
            "तुम्ही वेगळ्या पद्धतीने विचारू शकता का? 'पीएम-किसान काय आहे' असे विचारून पहा."
        ]
    };

    // 2. Initialize
    useEffect(() => {
        const welcomeMsg = {
            en: "Namaste! I am your Govt Buddy for Agriculture. Ask me about schemes, loans, or farming tips.",
            hi: "नमस्ते! मैं कृषि के लिए आपका सरकारी साथी हूं। मुझसे योजनाओं, ऋण या खेती के सुझावों के बारे में पूछें।",
            od: "नमस्ते! मी तुमचा शेतीविषयक सरकारी मित्र आहे. मला योजना, कर्ज किंवा शेती टिप्सबद्दल विचारा."
        };
        setMessages([{
            role: 'bot',
            content: welcomeMsg[lang] || welcomeMsg['en'],
            time: new Date()
        }]);
    }, [lang]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // 3. Logic
    const handleSend = async (text) => {
        const userText = text || input;
        if (!userText.trim()) return;

        setMessages(prev => [...prev, { role: 'user', content: userText, time: new Date() }]);
        setInput('');
        setIsTyping(true);

        // Try the Agent Core Loop first
        const agentResponse = await processAgentQuery(userText, lang);

        if (agentResponse) {
            setMessages(prev => [...prev, { 
                role: 'bot', 
                type: 'agent',
                content: agentResponse, 
                time: new Date() 
            }]);
            
            // Text to Speech for the decision
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(agentResponse.decision);
                utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'od' ? 'mr-IN' : 'en-US';
                window.speechSynthesis.speak(utterance);
            }
        } else {
            // Fallback to Knowledge Base
            let responseText = '';
            const lowerText = userText.toLowerCase();

            const match = knowledgeBase.find(kb =>
                kb.keywords.some(k => lowerText.includes(k.toLowerCase()))
            );

            if (match) {
                responseText = match.response[lang] || match.response['en'];
            } else {
                const defaults = defaultResponses[lang] || defaultResponses['en'];
                responseText = defaults[Math.floor(Math.random() * defaults.length)];
            }

            setMessages(prev => [...prev, { 
                role: 'bot', 
                type: 'text',
                content: responseText, 
                time: new Date() 
            }]);

            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(responseText.replace(/\*\*/g, '').replace(/✅|👤|📄|🚀/g, ''));
                utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'od' ? 'mr-IN' : 'en-US';
                window.speechSynthesis.speak(utterance);
            }
        }
        
        setIsTyping(false);
    };

    const handleVoice = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            toast.error("Your browser doesn't support Voice Input.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'od' ? 'mr-IN' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.start();

        toast.info(lang === 'od' ? "ऐकत आहे..." : "Listening...", {
            autoClose: 3000,
            icon: <Mic className="animate-pulse text-red-500" />
        });

        recognition.onresult = (event) => {
            const speechResult = event.results[0][0].transcript;
            setInput(speechResult);
            setTimeout(() => handleSend(speechResult), 500);
        };

        recognition.onerror = (event) => {
            console.error(event.error);
            toast.error("Voice input failed. Try again.");
        };
    };

    const suggestions = [
        { en: "PM-Kisan Status", hi: "पीएम-किसान स्थिति", od: "पीएम-किसान स्थिती" },
        { en: "KCC Loan Apply", hi: "KCC लोन आवेदन", od: "KCC कर्ज अर्ज" },
        { en: "Mandi Prices", hi: "मंडी भाव", od: "मंडी दर" },
        { en: "Weather Today", hi: "आज का मौसम", od: "आजचे हवामान" }
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl relative">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex items-center justify-between text-white z-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-lg">
                        <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black flex items-center gap-2">
                            Govt Buddy <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                        </h3>
                        <p className="text-white/80 font-medium text-sm">
                            {lang === 'od' ? 'तुमचा सरकारी मित्र' : lang === 'hi' ? 'आपका सरकारी साथी' : 'Your Agriculture Assistant'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2 relative z-10">
                    <button
                        onClick={() => setMessages([])}
                        className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                        title="Clear Chat"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                        <HelpCircle className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-slate-950/50 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
                <div className="text-center text-xs font-bold text-slate-400 my-4 uppercase tracking-widest">
                    {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>

                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
                    >
                        <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {msg.role === 'bot' && (
                                <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg border border-white/20">
                                    <Bot className="w-5 h-5" />
                                </div>
                            )}

                            <div className={`p-4 rounded-[1.25rem] shadow-sm relative group text-sm leading-relaxed ${msg.role === 'user'
                                ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-500/20'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-700'
                                }`}>
                                <div className="whitespace-pre-wrap">
                                    {msg.type === 'agent' ? (
                                        <div className="space-y-4 min-w-[280px]">
                                            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-black text-lg border-b border-slate-100 dark:border-slate-700 pb-2">
                                                <CheckCircle2 className="w-5 h-5" /> 
                                                <span>Final Decision</span>
                                            </div>
                                            <p className="font-bold text-base bg-green-50 dark:bg-green-900/20 p-3 rounded-xl border border-green-100 dark:border-green-800">
                                                {msg.content.decision}
                                            </p>

                                            <div className="grid grid-cols-1 gap-3">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase">
                                                        <TrendingUp className="w-3 h-3" /> Reasoning
                                                    </div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed indent-4">
                                                        {msg.content.reasoning}
                                                    </p>
                                                </div>

                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-xs uppercase">
                                                        <AlertTriangle className="w-3 h-3" /> Risks
                                                    </div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed indent-4">
                                                        {msg.content.risks}
                                                    </p>
                                                </div>

                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase">
                                                        <ArrowRightCircle className="w-3 h-3" /> Action Steps
                                                    </div>
                                                    <div className="flex flex-col gap-1.5">
                                                        {msg.content.actionSteps.map((step, idx) => (
                                                            <div key={idx} className="flex gap-2 items-start bg-slate-50 dark:bg-slate-900 p-2 rounded-lg text-xs border border-slate-100 dark:border-slate-800">
                                                                <span className="w-4 h-4 bg-amber-100 dark:bg-amber-900/40 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px]">{idx + 1}</span>
                                                                {step}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-700">
                                                     <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
                                                        <Lightbulb className="w-3 h-3" /> Extra Suggestion
                                                    </div>
                                                    <p className="text-xs italic text-slate-500 dark:text-slate-400">
                                                        "{msg.content.extraSuggestion}"
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-2 pt-2">
                                                <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-md text-[9px] font-bold">
                                                    <CloudIcon className="w-3 h-3" /> Weather API
                                                </div>
                                                <div className="flex items-center gap-1 px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-md text-[9px] font-bold">
                                                    <TrendingUp className="w-3 h-3" /> Market API
                                                </div>
                                                <div className="flex items-center gap-1 px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-md text-[9px] font-bold">
                                                    <ClipboardList className="w-3 h-3" /> Schemes DB
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        msg.content
                                    )}
                                </div>
                                <div className={`text-[10px] mt-1.5 font-bold opacity-60 flex items-center gap-1 ${msg.role === 'user' ? 'text-indigo-100 justify-end' : 'text-slate-400'}`}>
                                    {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    {msg.role === 'bot' && <CheckCircle2 className="w-2.5 h-2.5" />}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className="bg-white dark:bg-slate-800 px-6 py-4 rounded-[2rem] rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-400 animate-pulse">Govt Buddy is typing...</span>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                            </div>
                        </div>
                    </motion.div>
                )}
                <div ref={scrollRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-10">
                {/* Suggestions Pills */}
                <div className="flex overflow-x-auto gap-2 mb-4 pb-2 scrollbar-hide">
                    {suggestions.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => handleSend(s[lang] || s['en'])}
                            className="flex-shrink-0 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md"
                        >
                            {s[lang] || s['en']}
                        </button>
                    ))}
                </div>

                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 p-2 rounded-[2rem] border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-indigo-500 transition-all shadow-inner"
                >
                    <button
                        type="button"
                        onClick={handleVoice}
                        className="p-4 bg-white dark:bg-slate-800 text-slate-500 hover:text-indigo-600 rounded-full shadow-sm hover:shadow-md transition-all"
                    >
                        <Mic className="w-5 h-5" />
                    </button>

                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={lang === 'od' ? "योजनेबद्दल विचारा..." : lang === 'hi' ? "योजनाओं के बारे में पूछें..." : "Ask about schemes..."}
                        className="flex-1 bg-transparent border-none outline-none px-2 py-3 text-base font-medium text-slate-800 dark:text-white placeholder:text-slate-400"
                    />

                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="p-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-full transition-all shadow-lg shadow-indigo-500/30 hover:scale-105 active:scale-95"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AIChatbot;
