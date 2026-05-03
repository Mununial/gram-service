import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    IndianRupee, TrendingUp, TrendingDown, PiggyBank,
    Calculator, Sprout, Tractor, Wallet, ArrowRight,
    CheckCircle2, AlertTriangle, Plus, X, BarChart3,
    Leaf, Coins, Milestone, Users, Calendar, Filter,
    ChevronDown, Trash2, PieChart, Download, CloudRain, 
    Zap, FileText, Navigation, Settings, Wrench, Warehouse, 
    History, Clock, Target, ShieldCheck, Info, Camera, Scan, Globe, Newspaper
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toast } from 'react-toastify';
import { useLanguage } from '../context/LanguageContext';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

const FinancialPlanning = () => {
    const { lang, t } = useLanguage(); 
    const [activeTab, setActiveTab] = useState('overview'); 
    const [showAddModal, setShowAddModal] = useState(false);
    const [showSchemeModal, setShowSchemeModal] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [farmerType, setFarmerType] = useState('small');
    const [filterType, setFilterType] = useState('all'); // all, income, expense
    const [selectedGoal, setSelectedGoal] = useState(null);

    // 1. Multi-Language UI Text
    const t_f = {
        title: { en: 'Farm Ledger', od: 'ଚାଷ ଖାତା' },
        balance: { en: 'Farm Balance', od: 'ଚାଷ ବାଲାନ୍ସ' },
        income: { en: 'Income', od: 'ଆୟ' },
        expense: { en: 'Expense', od: 'ଖର୍ଚ୍ଚ' },
        overview: { en: 'Snapshot', od: 'ସଂକ୍ଷିପ୍ତ ସୂଚନା' },
        ledger: { en: 'Ledger', od: 'ଖାତାବହି' },
        analysis: { en: 'Analytics', od: 'ବିଶ୍ଳେଷଣ' },
        advisory: { en: 'Smart Plan', od: 'ସ୍ମାର୍ଟ ଯୋଜନା' },
        goals: { en: 'Goals', od: 'ଲକ୍ଷ୍ୟ' },
        addBtn: { en: 'Add Entry', od: 'ନୂଆ ଏଣ୍ଟ୍ରି' },
        save: { en: 'Save Record', od: 'ସେଭ୍ କରନ୍ତୁ' },
        category: { en: 'Category', od: 'ଶ୍ରେଣୀ' },
        amount: { en: 'Amount', od: 'ପରିମାଣ' },
        date: { en: 'Date', od: 'ତାରିଖ' },
        delete: { en: 'Delete', od: 'ଡିଲିଟ୍' },
        download: { en: 'Download PDF', od: 'PDF ଡାଉନଲୋଡ୍' },
        applyNow: { en: 'Apply Now', od: 'ବର୍ତ୍ତମାନ ଆବେଦନ କରନ୍ତୁ' },
        viewDetails: { en: 'View Details', od: 'ବିବରଣୀ ଦେଖନ୍ତୁ' },
        addGoal: { en: 'Add Goal', od: 'ଲକ୍ଷ୍ୟ ଯୋଡନ୍ତୁ' },
        verified: { en: 'Verified', od: 'ଯାଞ୍ଚ ହୋଇଛି' },
        assetFlow: { en: 'Asset & Debt Flow', od: 'ସମ୍ପତ୍ତି ଓ ଋଣ ପ୍ରବାହ' },
        insights: { en: 'Smart Insights', od: 'ସ୍ମାର୍ଟ ସୂଚନା' },
        recommendation: { en: 'Recommendation', od: 'ସୁପାରିଶ' },
        activatePlan: { en: 'Activate Plan', od: 'ଯୋଜନା ସକ୍ରିୟ କରନ୍ତୁ' }
    };

    const getT = (key) => t_f[key][lang] || t_f[key]['en'];

    // 2. State & Data
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('gramai_farm_transactions');
        return saved ? JSON.parse(saved) : [
            { id: 1, type: 'income', category: 'sell', amount: 85000, date: '2025-06-15', note: 'Paddy Sale Mandi (Bhubaneswar)' },
            { id: 2, type: 'expense', category: 'fertilizer', amount: 14500, date: '2025-06-20', note: 'NPK and Urea (Cuttack Store)' },
            { id: 3, type: 'expense', category: 'labor', amount: 12000, date: '2025-06-25', note: 'Transplanting Labor (10 workers)' },
            { id: 4, type: 'expense', category: 'machine', amount: 6500, date: '2025-06-28', note: 'Tractor Rent for Plowing' },
            { id: 5, type: 'income', category: 'govt', amount: 2000, date: '2025-07-01', note: 'PM-KISAN Installment' },
            { id: 6, type: 'income', category: 'govt', amount: 5000, date: '2025-07-05', note: 'KALIA Scheme Benefit' },
            { id: 7, type: 'expense', category: 'seeds', amount: 3200, date: '2025-07-10', note: 'Paddy Seeds (CR 1014)' },
            { id: 8, type: 'expense', category: 'pesticides', amount: 4800, date: '2025-07-15', note: 'Pesticides for Stem Borer' },
            { id: 9, type: 'income', category: 'sell', amount: 12000, date: '2025-07-20', note: 'Vegetable Sale (Local Haat)' },
            { id: 10, type: 'expense', category: 'transport', amount: 1500, date: '2025-07-22', note: 'Auto Rickshaw Rent for Market' },
            { id: 11, type: 'expense', category: 'labor', amount: 5000, date: '2025-08-01', note: 'Weeding Operation' },
            { id: 12, type: 'income', category: 'govt', amount: 3000, date: '2025-08-10', note: 'Odisha Seed Subsidy' },
            { id: 13, type: 'expense', category: 'machine', amount: 2500, date: '2025-08-15', note: 'Power Tiller Service' },
            { id: 14, type: 'expense', category: 'other', amount: 800, date: '2025-08-20', note: 'Snacks for Labor' },
            { id: 15, type: 'income', category: 'sell', amount: 45000, date: '2025-09-01', note: 'Green Gram Sale' },
            { id: 16, type: 'expense', category: 'fertilizer', amount: 7000, date: '2025-09-05', note: 'Organic Manure Purchase' },
            { id: 17, type: 'expense', category: 'labor', amount: 9000, date: '2025-09-10', note: 'Harvesting Labor' },
            { id: 18, type: 'income', category: 'govt', amount: 10000, date: '2025-09-15', note: 'Balaram Scheme Loan Disbursal' },
            { id: 19, type: 'expense', category: 'loan_interest', amount: 1200, date: '2025-10-01', note: 'KCC Loan Interest' },
            { id: 20, type: 'income', category: 'sell', amount: 62000, date: '2025-10-15', note: 'Main Paddy Harvest Sale' },
            { id: 21, type: 'expense', category: 'storage', amount: 3000, date: '2025-10-20', note: 'Cold Storage Rent' },
            { id: 22, type: 'expense', category: 'machine', amount: 15000, date: '2025-11-01', note: 'Down Payment for Pump Set' },
            { id: 23, type: 'income', category: 'govt', amount: 2000, date: '2025-11-05', note: 'PM-KISAN Next Installment' },
            { id: 24, type: 'expense', category: 'seeds', amount: 4500, date: '2025-11-15', note: 'Mustard Seeds for Winter' },
            { id: 25, type: 'expense', category: 'fertilizer', amount: 6000, date: '2025-11-20', note: 'DAP Purchase' },
            { id: 26, type: 'income', category: 'sell', amount: 8000, date: '2025-12-01', note: 'Dairy Income' },
            { id: 27, type: 'expense', category: 'other', amount: 2000, date: '2025-12-10', note: 'Farm Fence Repair' },
            { id: 28, type: 'expense', category: 'labor', amount: 4000, date: '2025-12-15', note: 'Irrigation Labor' },
            { id: 29, type: 'income', category: 'sell', amount: 15000, date: '2025-12-25', note: 'Potato Sale' },
            { id: 30, type: 'expense', category: 'machine', amount: 2000, date: '2025-12-30', note: 'Pump Diesel Cost' },
            { id: 31, type: 'income', category: 'sell', amount: 95000, date: '2026-01-10', note: 'Sugarcane Sale to Nayagarh Sugar Mill' },
            { id: 32, type: 'expense', category: 'fertilizer', amount: 12000, date: '2026-01-15', note: 'Potash and Super Phosphate' },
            { id: 33, type: 'income', category: 'govt', amount: 4000, date: '2026-02-01', note: 'Odisha Farm Equipment Subsidy' },
            { id: 34, type: 'expense', category: 'labor', amount: 15000, date: '2026-02-10', note: 'Sugarcane Harvesting Labor' },
            { id: 35, type: 'expense', category: 'transport', amount: 3500, date: '2026-02-12', note: 'Truck Rent for Sugarcane Transport' },
        ];
    });

    const [goals, setGoals] = useState([
        { id: 1, title: 'ଟ୍ରାକ୍ଟର କିଣିବା (Tractor Fund)', target: 550000, current: 124000, deadline: '2026-12-30', color: 'bg-blue-500' },
        { id: 2, title: 'ପିଲାଙ୍କ ଉଚ୍ଚଶିକ୍ଷା (Education Fund)', target: 200000, current: 85000, deadline: '2027-05-15', color: 'bg-green-500' },
        { id: 3, title: 'ନୂଆ ବୋରୱେଲ୍ (Borewell Installation)', target: 80000, current: 45000, deadline: '2026-03-20', color: 'bg-orange-500' },
        { id: 4, title: 'ଝିଅ ବାହାଘର (Marriage Fund)', target: 500000, current: 150000, deadline: '2028-11-25', color: 'bg-pink-500' }
    ]);

    const [newEntry, setNewEntry] = useState({ type: 'expense', amount: '', category: 'seeds', note: '' });

    useEffect(() => {
        localStorage.setItem('gramai_farm_transactions', JSON.stringify(transactions));
    }, [transactions]);

    // 3. Derived Calculations
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = totalIncome - totalExpense;

    const filteredTransactions = transactions.filter(t => {
        if (filterType === 'all') return true;
        return t.type === filterType;
    });

    const categories = {
        expense: [
            { id: 'seeds', label: { en: 'Seeds', od: 'ବିହନ' }, icon: Sprout, color: 'text-green-600 bg-green-100' },
            { id: 'fertilizer', label: { en: 'Fertilizer', od: 'ସାର' }, icon: Leaf, color: 'text-emerald-600 bg-emerald-100' },
            { id: 'labor', label: { en: 'Labor', od: 'ଶ୍ରମିକ' }, icon: Users, color: 'text-orange-600 bg-orange-100' },
            { id: 'machine', label: { en: 'Machine', od: 'ଯନ୍ତ୍ରପାତି' }, icon: Tractor, color: 'text-blue-600 bg-blue-100' },
            { id: 'other', label: { en: 'Other', od: 'ଅନ୍ୟାନ୍ୟ' }, icon: AlertTriangle, color: 'text-slate-600 bg-slate-100' }
        ],
        income: [
            { id: 'sell', label: { en: 'Crop Sale', od: 'ଫସଲ ବିକ୍ରୟ' }, icon: Coins, color: 'text-yellow-600 bg-yellow-100' },
            { id: 'govt', label: { en: 'Govt Scheme', od: 'ସରକାରୀ ଯୋଜନା' }, icon: IndianRupee, color: 'text-green-600 bg-green-100' },
            { id: 'loan', label: { en: 'Loan', od: 'ଋଣ' }, icon: Wallet, color: 'text-purple-600 bg-purple-100' }
        ]
    };

    // 4. Handlers
    const addTransaction = () => {
        if (!newEntry.amount || isNaN(newEntry.amount)) return toast.error("Enter valid amount");
        const entry = {
            id: Date.now(),
            ...newEntry,
            amount: parseFloat(newEntry.amount),
            date: new Date().toISOString().split('T')[0]
        };
        setTransactions([entry, ...transactions]);
        setShowAddModal(false);
        setNewEntry({ type: 'expense', amount: '', category: 'seeds', note: '' });
        toast.success("Transaction recorded");
    };

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
        toast.info("Deleted transaction");
    };

    const downloadPDF = () => {
        try {
            const doc = new jsPDF();
            doc.setFillColor(34, 197, 94);
            doc.rect(0, 0, 210, 40, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(24);
            doc.text("GramAI Farm Ledger Report", 105, 25, { align: 'center' });
            
            doc.setTextColor(50, 50, 50);
            doc.setFontSize(12);
            doc.text(`Farmer ID: GA-${Math.floor(Math.random()*9000)+1000}`, 20, 50);
            doc.text(`Date of Report: ${new Date().toLocaleDateString()}`, 20, 57);
            
            doc.line(20, 65, 190, 65);
            doc.setFontSize(14);
            doc.text(`Total Income: Rs. ${totalIncome.toLocaleString()}`, 20, 75);
            doc.text(`Total Expense: Rs. ${totalExpense.toLocaleString()}`, 20, 82);
            doc.setTextColor(34, 197, 94);
            doc.text(`Net Balance: Rs. ${balance.toLocaleString()}`, 20, 89);
            
            doc.setTextColor(100, 100, 100);
            doc.setFontSize(10);
            let y = 110;
            doc.text("DATE | TYPE | CATEGORY | AMOUNT | NOTE", 20, y);
            doc.line(20, y+2, 190, y+2);
            y += 10;
            
            transactions.forEach((t, i) => {
                const line = `${t.date} | ${t.type.toUpperCase()} | ${t.category} | ${t.amount} | ${t.note || '-'}`;
                doc.text(line, 20, y);
                y += 8;
                if (y > 280) { doc.addPage(); y = 20; }
            });
            
            doc.save("GramAI_Farm_Ledger.pdf");
            toast.success("PDF Downloaded!");
        } catch (e) { toast.error("PDF Export failed"); }
    };

    // 5. Chart Config
    const chartData = {
        labels: ['Income', 'Expense', 'Balance'],
        datasets: [{
            data: [totalIncome, totalExpense, balance],
            backgroundColor: ['#22c55e', '#ef4444', '#3b82f6'],
            borderRadius: 12,
            maxBarThickness: 50
        }]
    };

    const doughnutData = {
        labels: ['Seeds', 'Fertilizer', 'Labor', 'Machine', 'Other'],
        datasets: [{
            data: [4000, 12500, 8000, 4500, 1000], // Mock breakdown
            backgroundColor: ['#4ade80', '#10b981', '#f97316', '#3b82f6', '#94a3b8'],
            borderWidth: 0
        }]
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-24 px-4 sm:px-0">
            {/* Header / Wallet Section */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">{getT('balance')}</p>
                            <h2 className="text-5xl font-black italic">₹{balance.toLocaleString()}</h2>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => {
                                    setIsScanning(true);
                                    setTimeout(() => {
                                        setIsScanning(false);
                                        const mockAmt = Math.floor(Math.random() * 5000) + 1000;
                                        setNewEntry({ type: 'expense', amount: mockAmt.toString(), category: 'seeds', note: 'AI Scanned Bill' });
                                        setShowAddModal(true);
                                        toast.success("Bill Scanned! Confirm details.");
                                    }, 2000);
                                }}
                                className="p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/5 shadow-xl hover:bg-primary-600 transition-all group"
                            >
                                {isScanning ? <Clock className="w-5 h-5 text-white animate-spin" /> : <Camera className="w-5 h-5 text-primary-400 group-hover:text-white" />}
                            </button>
                            <div className="p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/5 shadow-xl">
                                <Wallet className="w-5 h-5 text-primary-400" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 backdrop-blur-md p-5 rounded-[1.5rem] border border-white/5 flex items-center gap-4">
                            <div className="p-3 bg-green-500/20 rounded-xl"><IndianRupee className="w-5 h-5 text-green-400" /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{getT('income')}</p>
                                <p className="text-xl font-black text-green-400">₹{totalIncome.toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-5 rounded-[1.5rem] border border-white/5 flex items-center gap-4">
                            <div className="p-3 bg-red-500/20 rounded-xl"><IndianRupee className="w-5 h-5 text-red-400" /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{getT('expense')}</p>
                                <p className="text-xl font-black text-red-400">₹{totalExpense.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-2 rounded-2xl flex gap-1 overflow-x-auto scrollbar-hide shadow-sm">
                {['overview', 'ledger', 'analysis', 'advisory'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 px-6 rounded-xl font-black text-[11px] uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === tab
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl'
                            : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                    >
                        {getT(tab)}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        {/* Scheme Poster */}
                        <div className="bg-gradient-to-br from-amber-400 to-orange-600 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl group">
                            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                                <div className="p-6 bg-white/20 backdrop-blur-2xl rounded-full border border-white/20 shadow-2xl animate-pulse">
                                    <IndianRupee size={20} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-4xl font-black italic tracking-tighter leading-none mb-3">PM-KISAN <span className="text-slate-900">PRO PLAN</span></h3>
                                    <p className="text-lg font-bold text-white/90 max-w-md">Next ₹2000 is coming in 15 days. Don't spend it on groceries! Buy high-quality seeds.</p>
                                    <div className="flex gap-4 mt-6 justify-center md:justify-start">
                                        <button 
                                            onClick={() => {
                                                setShowSchemeModal(true);
                                                toast.info("Opening PM-KISAN Pro Flow...");
                                            }}
                                            className="px-6 py-3 bg-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-transform"
                                        >
                                            {getT('applyNow')}
                                        </button>
                                        <button 
                                            onClick={() => setShowSchemeModal(true)}
                                            className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-transform"
                                        >
                                            {getT('viewDetails')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Goals Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center px-4">
                                <h4 className="text-lg font-black italic flex items-center gap-2"><Target className="text-primary-600" /> {getT('goals')}</h4>
                                <button className="text-[10px] font-black uppercase text-primary-600 border-b-2 border-primary-600">{getT('addGoal')}</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {goals.map(goal => (
                                    <div 
                                        key={goal.id} 
                                        onClick={() => setSelectedGoal(goal)}
                                        className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group cursor-pointer"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <h5 className="font-black text-slate-800 dark:text-white leading-tight">{goal.title}</h5>
                                            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl text-slate-400 group-hover:text-primary-600 transition-colors"><Plus size={14} /></div>
                                        </div>
                                        <div className="flex items-end justify-between mb-2">
                                            <p className="text-2xl font-black italic">₹{goal.current.toLocaleString()}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">Target: ₹{goal.target.toLocaleString()}</p>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }} 
                                                animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                                                className={`h-full ${goal.color}`}
                                            />
                                        </div>
                                        <div className="flex justify-between mt-2 text-[9px] font-black uppercase tracking-widest text-slate-400 italic">
                                            <span>{Math.round((goal.current / goal.target) * 100)}% Reached</span>
                                            <span>Due: {goal.deadline}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'ledger' && (
                    <motion.div key="ledger" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {['all', 'income', 'expense'].map(f => (
                                <button 
                                    key={f}
                                    onClick={() => setFilterType(f)}
                                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === f ? 'bg-primary-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700'}`}
                                >
                                    {f}
                                </button>
                            ))}
                            <button onClick={downloadPDF} className="ml-auto px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                <Download size={14} /> PDF
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {filteredTransactions.map(t => (
                                <div key={t.id} className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:shadow-xl transition-all group relative">
                                    <div className="flex items-center gap-5">
                                        <div className={`p-4 rounded-[1.2rem] ${t.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {categories[t.type].find(c => c.id === t.category)?.icon ? React.createElement(categories[t.type].find(c => c.id === t.category).icon, { size: 24 }) : <Info size={20} />}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-800 dark:text-white mb-0.5">{t.note || t.category}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.date} • {t.category}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className={`text-xl font-black italic ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                                            </p>
                                            <span className="text-[9px] font-black text-slate-300 uppercase leading-none">{getT('verified')}</span>
                                        </div>
                                        <button onClick={() => deleteTransaction(t.id)} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/20 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                                    <History size={20} className="mx-auto text-slate-200 mb-4" />
                                    <p className="font-bold text-slate-400">No transactions found for this filter.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'analysis' && (
                    <motion.div key="analysis" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl">
                            <h4 className="text-xl font-black italic mb-8">{getT('assetFlow')}</h4>
                            <div className="h-64 flex items-center justify-center">
                                <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { grid: { display: false } }, x: { grid: { display: false } } } }} />
                            </div>
                        </div>
                        <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/30 blur-[50px] -mr-16 -mt-16"></div>
                            <h4 className="text-xl font-black italic mb-8 flex items-center gap-2">{getT('insights')} <Sparkles size={18} className="text-amber-400" /></h4>
                            <div className="space-y-6">
                                <div onClick={() => toast.info("Soil testing booked for your farm!")} className="flex gap-4 cursor-pointer hover:bg-white/5 p-2 rounded-2xl transition-all">
                                    <div className="p-3 bg-white/10 rounded-xl shrink-0"><TrendingDown className="text-red-400" /></div>
                                    <p className="text-sm font-bold text-slate-300 leading-relaxed">Your fertilizer spending is 22% higher than similar farms in your area. <span className="text-primary-400 underline">Book Soil Test</span></p>
                                </div>
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white/10 rounded-xl shrink-0"><ShieldCheck className="text-green-400" /></div>
                                    <p className="text-sm font-bold text-slate-300 leading-relaxed">You have enough savings to buy seeds for Kharif without a loan! Debt risk: <span className="text-green-400">Low</span></p>
                                </div>
                                <div onClick={() => toast.success("Price alert set! We will notify you.")} className="p-4 bg-primary-600/20 border border-primary-600/30 rounded-2xl cursor-pointer hover:bg-primary-600/30 transition-all">
                                    <p className="text-[10px] uppercase font-black tracking-widest text-primary-400 mb-2">{getT('recommendation')}</p>
                                    <p className="text-xs font-bold text-white leading-relaxed">Sell your remaining paddy stock by Friday. Prices expected to dip by 4% next week. <span className="underline italic">Set Alert</span></p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Community News Feed */}
                        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl">
                            <h4 className="text-xl font-black italic mb-8 flex items-center gap-2"><Newspaper size={20} className="text-primary-600" /> {lang === 'od' ? 'ଚାଷୀ ସମ୍ବାଦ' : 'Farmer News Feed'}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-3xl">
                                    <p className="text-[9px] font-black text-primary-600 uppercase mb-2">Mandi Update</p>
                                    <p className="font-bold text-sm mb-3">Sambalpur Mandi paddy prices up by ₹150/quintal today.</p>
                                    <button className="text-[10px] font-black text-slate-400 flex items-center gap-1">READ MORE <ArrowRight size={10}/></button>
                                </div>
                                <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-3xl">
                                    <p className="text-[9px] font-black text-amber-600 uppercase mb-2">Weather Forecast</p>
                                    <p className="font-bold text-sm mb-3">Heavy rain expected in Coastal Odisha next 48 hours. Protect harvests.</p>
                                    <button className="text-[10px] font-black text-slate-400 flex items-center gap-1">READ MORE <ArrowRight size={10}/></button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'advisory' && (
                    <motion.div key="advisory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                         <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl flex gap-1 overflow-x-auto border border-slate-100 dark:border-slate-800">
                            {[
                                { id: 'small', label: 'Small (< 2 Ac)' },
                                { id: 'medium', label: 'Medium (2-10 Ac)' },
                                { id: 'commercial', label: 'Comm (> 10 Ac)' }
                            ].map(p => (
                                <button 
                                    key={p.id}
                                    onClick={() => setFarmerType(p.id)}
                                    className={`flex-1 py-3 px-4 rounded-xl font-black text-[10px] uppercase tracking-wider transition-colors ${farmerType === p.id ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>
                        <AdvisorySection type={farmerType} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            <button
                onClick={() => setShowAddModal(true)}
                className="fixed bottom-24 right-6 w-12 h-12 bg-primary-600 text-white rounded-full shadow-[0_10px_40px_rgba(34,197,94,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-4 border-white dark:border-slate-900"
            >
                <Plus size={20} />
            </button>

            {/* Add Record Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 40, opacity: 0 }} className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-3xl font-black italic tracking-tighter">{getT('addBtn')}</h3>
                                <button onClick={() => setShowAddModal(false)} className="p-3 bg-red-100 text-red-600 rounded-full"><X size={20} /></button>
                            </div>
                            
                            <div className="space-y-8">
                                <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[1.5rem]">
                                    <button onClick={() => setNewEntry({...newEntry, type: 'expense'})} className={`flex-1 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${newEntry.type === 'expense' ? 'bg-white dark:bg-slate-700 shadow-xl text-red-600' : 'text-slate-400'}`}>Expense</button>
                                    <button onClick={() => setNewEntry({...newEntry, type: 'income'})} className={`flex-1 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${newEntry.type === 'income' ? 'bg-white dark:bg-slate-700 shadow-xl text-green-600' : 'text-slate-400'}`}>Income</button>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2 mb-3 block">{getT('amount')}</label>
                                    <div className="relative">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-300">₹</span>
                                        <input 
                                            type="number" 
                                            value={newEntry.amount}
                                            onChange={e => setNewEntry({...newEntry, amount: e.target.value})}
                                            className="w-full pl-14 pr-8 py-8 bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] text-4xl font-black outline-none focus:ring-4 focus:ring-primary-500/20 transition-all"
                                            placeholder="0"
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2 mb-3 block">{getT('category')}</label>
                                    <div className="grid grid-cols-4 gap-3">
                                        {categories[newEntry.type].map(cat => (
                                            <button 
                                                key={cat.id} 
                                                onClick={() => setNewEntry({...newEntry, category: cat.id})}
                                                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${newEntry.category === cat.id ? 'border-primary-600 bg-primary-50 dark:bg-primary-950/30' : 'border-transparent bg-slate-50 dark:bg-slate-800'}`}
                                            >
                                                <cat.icon size={20} className={newEntry.category === cat.id ? 'text-primary-600' : 'text-slate-400'} />
                                                <span className={`text-[8px] font-black uppercase truncate w-full text-center ${newEntry.category === cat.id ? 'text-primary-600' : 'text-slate-500'}`}>{cat.label[lang] || cat.label['en']}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <input 
                                    type="text" 
                                    value={newEntry.note}
                                    onChange={e => setNewEntry({...newEntry, note: e.target.value})}
                                    placeholder="Add a note (e.g. Sold to Raju)"
                                    className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-primary-600"
                                />

                                <button onClick={addTransaction} className="w-full py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-black text-lg tracking-widest shadow-2xl active:scale-95 transition-all uppercase">
                                    {getT('save')}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Goal Contribution Modal */}
            <AnimatePresence>
                {selectedGoal && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedGoal(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 40, opacity: 0 }} className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-2xl overflow-hidden text-center">
                            <div className={`w-16 h-16 ${selectedGoal.color} rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl`}>
                                <Target size={30} />
                            </div>
                            <h3 className="text-2xl font-black italic mb-2">{selectedGoal.title}</h3>
                            <p className="text-sm font-bold text-slate-500 mb-8 uppercase tracking-widest">{lang === 'od' ? 'ଟଙ୍କା ଜମା କରନ୍ତୁ' : 'Contribute to Goal'}</p>
                            
                            <div className="grid grid-cols-3 gap-3 mb-8">
                                {[500, 1000, 5000].map(amt => (
                                    <button 
                                        key={amt}
                                        onClick={() => {
                                            setGoals(prev => prev.map(g => g.id === selectedGoal.id ? {...g, current: g.current + amt} : g));
                                            toast.success(`₹${amt} added to your goal!`);
                                            setSelectedGoal(null);
                                        }}
                                        className="py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-black text-xs hover:bg-primary-600 hover:text-white transition-all border border-slate-100 dark:border-slate-700"
                                    >
                                        +₹{amt}
                                    </button>
                                ))}
                            </div>
                            
                            <button onClick={() => setSelectedGoal(null)} className="w-full py-4 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400">Cancel</button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Scheme Modal */}
            <AnimatePresence>
                {showSchemeModal && (
                    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowSchemeModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 40, opacity: 0 }} className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-8">
                                <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl flex items-center gap-2">
                                    <IndianRupee size={20} />
                                    <span className="font-black text-xs uppercase tracking-widest">PM-KISAN PRO</span>
                                </div>
                                <button onClick={() => setShowSchemeModal(false)} className="p-3 bg-red-100 text-red-600 rounded-full"><X size={20} /></button>
                            </div>
                            
                            <div className="space-y-6">
                                <h2 className="text-3xl font-black italic tracking-tighter leading-tight">{lang === 'od' ? 'ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ପ୍ରୋ ପ୍ଲାନ୍ ଆବେଦନ' : 'PM-KISAN Pro Plan Application'}</h2>
                                <p className="text-sm font-bold text-slate-500 leading-relaxed">{lang === 'od' ? 'ଏହି ପ୍ଲାନ୍ ମାଧ୍ୟମରେ ଆପଣ ଆଗାମୀ କିସ୍ତିକୁ ଆଗୁଆ ବ୍ୟବହାର କରି ଉନ୍ନତ ବିହନ ଏବଂ ସାର କିଣିପାରିବେ। ଆପଣଙ୍କୁ ୧୦% ଅତିରିକ୍ତ ସବସିଡି ମିଳିବ।' : 'Use your upcoming installment in advance to buy high-quality seeds and fertilizers. Get an extra 10% subsidy instantly.'}</p>
                                
                                <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{lang === 'od' ? 'ଆପଣଙ୍କ ସ୍ଥିତି' : 'Your Status'}</span>
                                        <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest">Eligible</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-[9px] font-bold text-slate-400 mb-1">{lang === 'od' ? 'ଉପଲବ୍ଧ କ୍ରେଡିଟ୍' : 'Available Credit'}</p>
                                            <p className="text-2xl font-black italic">₹2,000</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-bold text-slate-400 mb-1">{lang === 'od' ? 'ଅତିରିକ୍ତ ସବସିଡି' : 'Extra Subsidy'}</p>
                                            <p className="text-lg font-black text-primary-600">₹200</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-4">
                                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                                        <CheckCircle2 size={16} className="text-primary-600" />
                                        {lang === 'od' ? 'ଆପଣଙ୍କର ଆଧାର ସଂଯୋଗ ହୋଇଛି' : 'Aadhar Card Linked'}
                                    </div>
                                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                                        <CheckCircle2 size={16} className="text-primary-600" />
                                        {lang === 'od' ? 'ଚାଷୀ ID ଯାଞ୍ଚ ହୋଇଛି' : 'Farmer ID Verified'}
                                    </div>
                                </div>

                                <button 
                                    onClick={() => {
                                        toast.success("Application Submitted Successfully!");
                                        setShowSchemeModal(false);
                                    }}
                                    className="w-full py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-black text-lg tracking-widest shadow-2xl active:scale-95 transition-all uppercase"
                                >
                                    {lang === 'od' ? 'ଆବେଦନ କରନ୍ତୁ' : 'Submit Application'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Help components
const AdvisorySection = ({ type }) => {
    const plans = {
        small: [
            { title: 'ବିହନ ଉପରେ ବିନିଯୋଗ', desc: 'ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନରୁ ₹2000 ହାଇବ୍ରିଡ୍ ଧାନ ବିହନରେ ବିନିଯୋଗ କରନ୍ତୁ, ଯାହା ଅମଳକୁ 30% ବଢ଼ାଇବ।', icon: Sprout, color: 'text-green-600 bg-green-50' },
            { title: 'ଜରୁରୀକାଳୀନ ପାଣ୍ଠି', desc: 'ପୋକ ଆକ୍ରମଣ ପରି ଅପ୍ରତ୍ୟାଶିତ ଖର୍ଚ୍ଚ ପାଇଁ ବ୍ୟାଙ୍କରେ ₹2000 ସଞ୍ଚୟ ରଖନ୍ତୁ।', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50' }
        ],
        medium: [
            { title: 'ଯନ୍ତ୍ରପାତିର ବ୍ୟବହାର', desc: 'ଶ୍ରମିକ ଅଭାବରୁ ବଞ୍ଚିବା ପାଇଁ ଆଗୁଆ ହାରଭେଷ୍ଟର ବୁକ୍ କରନ୍ତୁ।', icon: Tractor, color: 'text-orange-600 bg-orange-50' },
            { title: 'ମୃତ୍ତିକା ପରୀକ୍ଷା', desc: 'ସାର ଖର୍ଚ୍ଚ 15% କମାଇବା ପାଇଁ GramAI ହବ୍‌ରେ ମୃତ୍ତିକା ପରୀକ୍ଷା କରାନ୍ତୁ।', icon: Wrench, color: 'text-primary-600 bg-primary-50' }
        ],
        commercial: [
            { title: 'ସିଧାସଳଖ ରପ୍ତାନି', desc: 'ବାସୁମତୀ ରପ୍ତାନି ଗୁଣବତ୍ତାକୁ ବଦଳାନ୍ତୁ। ଲାଭ 40% ବୃଦ୍ଧି ପାଇବାର ସମ୍ଭାବନା ଅଛି।', icon: Warehouse, color: 'text-purple-600 bg-purple-50' },
            { title: 'ସୌର ଶକ୍ତି', desc: '60% ସରକାରୀ ସବସିଡି ସହିତ ସୌର ପମ୍ପ ସ୍ଥାପନ କରନ୍ତୁ। ଜାଳେଣି ଖର୍ଚ୍ଚ ଶୂନ ହୋଇଯିବ।', icon: Zap, color: 'text-amber-600 bg-amber-50' }
        ]
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plans[type].map((plan, i) => (
                <div key={i} onClick={() => toast.success(`Plan "${plan.title}" Activated!`)} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all cursor-pointer group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform ${plan.color}`}>
                        <plan.icon size={20} />
                    </div>
                    <h5 className="font-black text-xl mb-3 tracking-tighter italic">{plan.title}</h5>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed">{plan.desc}</p>
                    <div className="mt-8 flex items-center gap-2 text-primary-600 font-black text-[10px] uppercase tracking-widest">
                        {getT('activatePlan')} <ArrowRight size={14} />
                    </div>
                </div>
            ))}
        </div>
    );
};

const Sparkles = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
);

export default FinancialPlanning;
