import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
    IndianRupee, FileText, CheckCircle2, AlertCircle,
    ChevronRight, Download, Phone, MapPin, Calendar,
    Users, Shield, Sprout, Tractor, Warehouse, CloudRain,
    BookOpen, Video, ExternalLink, Search, Filter,
    TrendingUp, Award, Building2, Landmark, Info, ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'react-toastify';

const GovernmentSchemes = () => {
    const { lang } = useLanguage(); // en, hi, mr
    const [selectedScheme, setSelectedScheme] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [applyStage, setApplyStage] = useState('info'); // info, apply, processing, success

    const getVal = (obj) => obj[lang] || obj['en'];

    const generatePDF = (scheme) => {
        try {
            const doc = new jsPDF();
            const title = getVal(scheme.name);

            doc.setFontSize(20);
            const splitTitle = doc.splitTextToSize(title, 170);
            doc.text(splitTitle, 20, 20);

            doc.setFontSize(12);
            doc.text(`Category: ${scheme.category.toUpperCase()}`, 20, 40);

            const desc = doc.splitTextToSize(getVal(scheme.description), 170);
            doc.text(desc, 20, 50);

            let y = 70;
            doc.setFontSize(14);
            doc.text("Benefits:", 20, y);
            y += 10;
            doc.setFontSize(12);
            const benefits = doc.splitTextToSize(getVal(scheme.benefit), 170);
            doc.text(benefits, 20, y);

            y += 20 + (benefits.length * 5);

            doc.setFontSize(14);
            doc.text("Eligibility:", 20, y);
            y += 10;
            doc.setFontSize(12);
            const eligibility = doc.splitTextToSize(getVal(scheme.eligibility), 170);
            doc.text(eligibility, 20, y);

            doc.save(`${title.substring(0, 10)}_guide.pdf`);
            toast.success("Scheme Guide Downloaded!");
        } catch (error) {
            console.error(error);
            toast.error("Could not generate PDF");
        }
    };

    // UI Translations
    const ui = {
        title: {
            en: 'Government Schemes & Solutions',
            od: 'ସରକାରୀ ଯୋଜନା ଏବଂ ସମାଧାନ'
        },
        subtitle: {
            en: 'Complete guide to utilize government schemes - Step by step process, documents, and solutions',
            od: 'ସରକାରୀ ଯୋଜନାଗୁଡ଼ିକର ଉପଯୋଗ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ଗାଇଡ୍ - ଧାପ ଅନୁଯାୟୀ ପ୍ରକ୍ରିୟା, କାଗଜପତ୍ର, ଏବଂ ସମାଧାନ'
        },
        searchPlaceholder: {
            en: 'Search schemes by name or description...',
            od: 'ନାମ କିମ୍ବା ବିବରଣୀ ଦ୍ୱାରା ଯୋଜନା ଖୋଜନ୍ତୁ...'
        },
        activeSchemes: {
            en: 'Active Schemes',
            od: 'ସକ୍ରିୟ ଯୋଜନାଗୁଡ଼ିକ'
        },
        benefit: { en: 'Benefit', od: 'ଲାଭ' },
        eligibility: { en: 'Eligibility', od: 'ଯୋଗ୍ୟତା' },
        helpline: { en: 'Helpline', od: 'ହେଲ୍ପଲାଇନ' },
        documents: { en: 'Required Documents', od: 'ଆବଶ୍ୟକ କାଗଜପତ୍ର' },
        steps: { en: 'Application Process', od: 'ଆବେଦନ ପ୍ରକ୍ରିୟା' },
        issues: { en: 'Common Issues', od: 'ସାଧାରଣ ସମସ୍ୟା' },
        tips: { en: 'Pro Tips', od: 'ବିଶେଷ ପରାମର୍ଶ' },
        viewGuide: { en: 'View Complete Guide', od: 'ସମ୍ପୂର୍ଣ୍ଣ ଗାଇଡ୍ ଦେଖନ୍ତୁ' },
        officialSite: { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
        watchVideo: { en: 'Watch Tutorial', od: 'ଟ୍ୟୁଟୋରିଆଲ୍ ଦେଖନ୍ତୁ' },
        downloadPdf: { en: 'Download PDF', od: 'PDF ଡାଉନଲୋଡ୍ କରନ୍ତୁ' }
    };

    const schemes = [

        {
            id: 1,
            name: { en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)', od: 'PM-KISAN (ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି)' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-green-600',
            benefit: { en: '₹6,000/year (₹2,000 every 4 months)', od: '₹6,000/ବର୍ଷ (ପ୍ରତି 4 ମାସରେ ₹2,000)' },
            eligibility: { en: 'All landholding farmers', od: 'ସମସ୍ତ ଜମିବାଡି ଥିବା କୃଷକ' },
            description: { en: 'Direct income support to all landholding farmers to supplement their financial needs.', od: 'କୃଷକମାନଙ୍କ ଆର୍ଥିକ ଆବଶ୍ୟକତା ପୂରଣ ପାଇଁ ସିଧାସଳଖ ଆୟ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-7144',
            website: 'https://pmkisan.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 2,
            name: { en: 'Odisha KALIA Scheme', od: 'ଓଡ଼ିଶା କାଳିଆ ଯୋଜନା (KALIA Scheme)' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-blue-600',
            benefit: { en: '₹10,000/year for cultivation', od: 'ଚାଷ ପାଇଁ ବର୍ଷକୁ ₹10,000' },
            eligibility: { en: 'Small & marginal farmers, landless laborers in Odisha', od: 'କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀ, ଭୂମିହୀନ ଶ୍ରମିକ' },
            description: { en: 'Financial assistance to farmers for agricultural activities and livelihood.', od: 'କୃଷି କାର୍ଯ୍ୟ ଏବଂ ଜୀବିକା ନିର୍ବାହ ପାଇଁ ଚାଷୀଙ୍କୁ ଆର୍ଥିକ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-6676',
            website: 'https://kalia.odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 3,
            name: { en: 'Biju Krushak Kalyan Yojana (BKKY)', od: 'ବିଜୁ କୃଷକ କଲ୍ୟାଣ ଯୋଜନା (BKKY)' },
            category: 'insurance',
            icon: Shield,
            color: 'bg-purple-600',
            benefit: { en: 'Health insurance up to ₹1 Lakh', od: '₹1 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା' },
            eligibility: { en: 'Farmers of Odisha', od: 'ଓଡ଼ିଶାର କୃଷକ ମାନେ' },
            description: { en: 'Health insurance coverage for farmers and their families.', od: 'କୃଷକ ଏବଂ ସେମାନଙ୍କ ପରିବାର ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା ଆବରଣ।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-5205',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 4,
            name: { en: 'Mukhyamantri Krushi Udyog Yojana', od: 'ମୁଖ୍ୟମନ୍ତ୍ରୀ କୃଷି ଉଦ୍ୟୋଗ ଯୋଜନା' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-orange-600',
            benefit: { en: 'Subsidy up to 50% for agro-industries', od: 'କୃଷି ଶିଳ୍ପ ପାଇଁ 50% ପର୍ଯ୍ୟନ୍ତ ସବସିଡି' },
            eligibility: { en: 'Agri-entrepreneurs, FPOs', od: 'କୃଷି ଉଦ୍ୟୋଗୀ, FPO' },
            description: { en: 'Encouraging establishment of commercial agri-enterprises.', od: 'ବାଣିଜ୍ୟିକ କୃଷି ଉଦ୍ୟୋଗ ପ୍ରତିଷ୍ଠାକୁ ପ୍ରୋତ୍ସାହିତ କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-1235',
            website: 'https://apicol.nic.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 5,
            name: { en: 'Jalanidhi Scheme', od: 'ଜଳନିଧି ଯୋଜନା' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-teal-600',
            benefit: { en: 'Subsidy on borewells and pumpsets', od: 'ବୋରୱେଲ ଏବଂ ପମ୍ପସେଟ୍ ଉପରେ ସବସିଡି' },
            eligibility: { en: 'Farmers with minimum land holding', od: 'ସର୍ବନିମ୍ନ ଜମି ଥିବା କୃଷକ' },
            description: { en: 'Creating additional irrigation potential for farmers.', od: 'କୃଷକମାନଙ୍କ ପାଇଁ ଅତିରିକ୍ତ ଜଳସେଚନ ସୁବିଧା ସୃଷ୍ଟି କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-3741',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 6,
            name: { en: 'Soura Jalanidhi', od: 'ସୌର ଜଳନିଧି' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-yellow-500',
            benefit: { en: '90% subsidy on solar water pumps', od: 'ସୌର ଜଳ ପମ୍ପ ଉପରେ 90% ସବସିଡି' },
            eligibility: { en: 'Farmers with valid borewell/dugwell', od: 'ବୋରୱେଲ / କୂଅ ଥିବା କୃଷକମାନେ' },
            description: { en: 'Promoting solar pumps to reduce dependency on electricity for irrigation.', od: 'ଜଳସେଚନ ପାଇଁ ବିଦ୍ୟୁତ୍ ଉପରେ ନିର୍ଭରଶୀଳତା ହ୍ରାସ କରିବାକୁ ସୌର ପମ୍ପକୁ ପ୍ରୋତ୍ସାହିତ କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-7865',
            website: 'https://odam.odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 7,
            name: { en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', od: 'ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା (PMFBY)' },
            category: 'insurance',
            icon: Shield,
            color: 'bg-red-500',
            benefit: { en: 'Crop insurance against natural calamities', od: 'ପ୍ରାକୃତିକ ବିପର୍ଯ୍ୟୟ ବିରୁଦ୍ଧରେ ଫସଲ ବୀମା' },
            eligibility: { en: 'All farmers growing notified crops', od: 'ସମସ୍ତ କୃଷକ ଯେଉଁମାନେ ବିଜ୍ଞପ୍ତି ପ୍ରାପ୍ତ ଫସଲ ଚାଷ କରନ୍ତି' },
            description: { en: 'Financial support to farmers suffering crop loss/damage.', od: 'ଫସଲ ନଷ୍ଟ ହେଲେ କୃଷକମାନଙ୍କୁ ଆର୍ଥିକ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-2814',
            website: 'https://pmfby.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 8,
            name: { en: 'e-NAM (National Agriculture Market)', od: 'ଇ-ନାମ୍ (ଜାତୀୟ କୃଷି ବଜାର)' },
            category: 'marketing',
            icon: TrendingUp,
            color: 'bg-indigo-500',
            benefit: { en: 'Better price discovery for produce', od: 'ଉତ୍ପାଦ ପାଇଁ ଉନ୍ନତ ମୂଲ୍ୟ' },
            eligibility: { en: 'All farmers, traders, FPOs', od: 'ସମସ୍ତ ଚାଷୀ, ବ୍ୟବସାୟୀ, FPO' },
            description: { en: 'Pan-India electronic trading portal networks existing APMC mandis.', od: 'ପ୍ୟାନ୍-ଇଣ୍ଡିଆ ଇଲେକ୍ଟ୍ରୋନିକ୍ ଟ୍ରେଡିଂ ପୋର୍ଟାଲ୍।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-8838',
            website: 'https://enam.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 9,
            name: { en: 'Gramin Bhandaran Yojana', od: 'ଗ୍ରାମୀଣ ଭଣ୍ଡାର ଯୋଜନା' },
            category: 'storage',
            icon: Warehouse,
            color: 'bg-slate-700',
            benefit: { en: 'Capital investment subsidy for rural godowns', od: 'ଗ୍ରାମୀଣ ଗୋଦାମ ପାଇଁ ପୁଞ୍ଜି ବିନିଯୋଗ ସବସିଡି' },
            eligibility: { en: 'Farmers, groups, NGOs, companies', od: 'କୃଷକ, ଗୋଷ୍ଠୀ, NGO' },
            description: { en: 'Creation of scientific storage capacity in rural areas to meet requirements of farmers.', od: 'ଗ୍ରାମାଞ୍ଚଳରେ ବୈଜ୍ଞାନିକ ସଂରକ୍ଷଣ କ୍ଷମତା ସୃଷ୍ଟି।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-6889',
            website: 'https://nabard.org',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 10,
            name: { en: 'Skill Training for Rural Youth (STRY)', od: 'ଗ୍ରାମୀଣ ଯୁବକମାନଙ୍କ ପାଇଁ ଦକ୍ଷତା ପ୍ରଶିକ୍ଷଣ (STRY)' },
            category: 'training',
            icon: BookOpen,
            color: 'bg-pink-600',
            benefit: { en: 'Free skill training in agri-based vocations', od: 'କୃଷି ଭିତ୍ତିକ ବୃତ୍ତିରେ ମାଗଣା ଦକ୍ଷତା ତାଲିମ' },
            eligibility: { en: 'Rural youth above 18 years', od: '18 ବର୍ଷରୁ ଊର୍ଦ୍ଧ୍ୱ ଗ୍ରାମୀଣ ଯୁବକ' },
            description: { en: 'Imparting skill-based training to rural youth to promote employment in agriculture.', od: 'କୃଷି କ୍ଷେତ୍ରରେ ନିଯୁକ୍ତିକୁ ପ୍ରୋତ୍ସାହିତ କରିବା ପାଇଁ ପ୍ରଶିକ୍ଷଣ।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-9015',
            website: 'https://manage.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 11,
            name: { en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi) Phase 2', od: 'PM-KISAN (ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି) ପର୍ଯ୍ୟାୟ 2' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-green-600',
            benefit: { en: '₹6,000/year (₹2,000 every 4 months)', od: '₹6,000/ବର୍ଷ (ପ୍ରତି 4 ମାସରେ ₹2,000)' },
            eligibility: { en: 'All landholding farmers', od: 'ସମସ୍ତ ଜମିବାଡି ଥିବା କୃଷକ' },
            description: { en: 'Direct income support to all landholding farmers to supplement their financial needs.', od: 'କୃଷକମାନଙ୍କ ଆର୍ଥିକ ଆବଶ୍ୟକତା ପୂରଣ ପାଇଁ ସିଧାସଳଖ ଆୟ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-7431',
            website: 'https://pmkisan.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 12,
            name: { en: 'Odisha KALIA Scheme Phase 2', od: 'ଓଡ଼ିଶା କାଳିଆ ଯୋଜନା (KALIA Scheme) ପର୍ଯ୍ୟାୟ 2' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-blue-600',
            benefit: { en: '₹10,000/year for cultivation', od: 'ଚାଷ ପାଇଁ ବର୍ଷକୁ ₹10,000' },
            eligibility: { en: 'Small & marginal farmers, landless laborers in Odisha', od: 'କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀ, ଭୂମିହୀନ ଶ୍ରମିକ' },
            description: { en: 'Financial assistance to farmers for agricultural activities and livelihood.', od: 'କୃଷି କାର୍ଯ୍ୟ ଏବଂ ଜୀବିକା ନିର୍ବାହ ପାଇଁ ଚାଷୀଙ୍କୁ ଆର୍ଥିକ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-4246',
            website: 'https://kalia.odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 13,
            name: { en: 'Biju Krushak Kalyan Yojana (BKKY) Phase 2', od: 'ବିଜୁ କୃଷକ କଲ୍ୟାଣ ଯୋଜନା (BKKY) ପର୍ଯ୍ୟାୟ 2' },
            category: 'insurance',
            icon: Shield,
            color: 'bg-purple-600',
            benefit: { en: 'Health insurance up to ₹1 Lakh', od: '₹1 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା' },
            eligibility: { en: 'Farmers of Odisha', od: 'ଓଡ଼ିଶାର କୃଷକ ମାନେ' },
            description: { en: 'Health insurance coverage for farmers and their families.', od: 'କୃଷକ ଏବଂ ସେମାନଙ୍କ ପରିବାର ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା ଆବରଣ।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-1150',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 14,
            name: { en: 'Mukhyamantri Krushi Udyog Yojana Phase 2', od: 'ମୁଖ୍ୟମନ୍ତ୍ରୀ କୃଷି ଉଦ୍ୟୋଗ ଯୋଜନା ପର୍ଯ୍ୟାୟ 2' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-orange-600',
            benefit: { en: 'Subsidy up to 50% for agro-industries', od: 'କୃଷି ଶିଳ୍ପ ପାଇଁ 50% ପର୍ଯ୍ୟନ୍ତ ସବସିଡି' },
            eligibility: { en: 'Agri-entrepreneurs, FPOs', od: 'କୃଷି ଉଦ୍ୟୋଗୀ, FPO' },
            description: { en: 'Encouraging establishment of commercial agri-enterprises.', od: 'ବାଣିଜ୍ୟିକ କୃଷି ଉଦ୍ୟୋଗ ପ୍ରତିଷ୍ଠାକୁ ପ୍ରୋତ୍ସାହିତ କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-5596',
            website: 'https://apicol.nic.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 15,
            name: { en: 'Jalanidhi Scheme Phase 2', od: 'ଜଳନିଧି ଯୋଜନା ପର୍ଯ୍ୟାୟ 2' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-teal-600',
            benefit: { en: 'Subsidy on borewells and pumpsets', od: 'ବୋରୱେଲ ଏବଂ ପମ୍ପସେଟ୍ ଉପରେ ସବସିଡି' },
            eligibility: { en: 'Farmers with minimum land holding', od: 'ସର୍ବନିମ୍ନ ଜମି ଥିବା କୃଷକ' },
            description: { en: 'Creating additional irrigation potential for farmers.', od: 'କୃଷକମାନଙ୍କ ପାଇଁ ଅତିରିକ୍ତ ଜଳସେଚନ ସୁବିଧା ସୃଷ୍ଟି କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-6143',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 16,
            name: { en: 'Soura Jalanidhi Phase 2', od: 'ସୌର ଜଳନିଧି ପର୍ଯ୍ୟାୟ 2' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-yellow-500',
            benefit: { en: '90% subsidy on solar water pumps', od: 'ସୌର ଜଳ ପମ୍ପ ଉପରେ 90% ସବସିଡି' },
            eligibility: { en: 'Farmers with valid borewell/dugwell', od: 'ବୋରୱେଲ / କୂଅ ଥିବା କୃଷକମାନେ' },
            description: { en: 'Promoting solar pumps to reduce dependency on electricity for irrigation.', od: 'ଜଳସେଚନ ପାଇଁ ବିଦ୍ୟୁତ୍ ଉପରେ ନିର୍ଭରଶୀଳତା ହ୍ରାସ କରିବାକୁ ସୌର ପମ୍ପକୁ ପ୍ରୋତ୍ସାହିତ କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-2864',
            website: 'https://odam.odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 17,
            name: { en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY) Phase 2', od: 'ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା (PMFBY) ପର୍ଯ୍ୟାୟ 2' },
            category: 'insurance',
            icon: Shield,
            color: 'bg-red-500',
            benefit: { en: 'Crop insurance against natural calamities', od: 'ପ୍ରାକୃତିକ ବିପର୍ଯ୍ୟୟ ବିରୁଦ୍ଧରେ ଫସଲ ବୀମା' },
            eligibility: { en: 'All farmers growing notified crops', od: 'ସମସ୍ତ କୃଷକ ଯେଉଁମାନେ ବିଜ୍ଞପ୍ତି ପ୍ରାପ୍ତ ଫସଲ ଚାଷ କରନ୍ତି' },
            description: { en: 'Financial support to farmers suffering crop loss/damage.', od: 'ଫସଲ ନଷ୍ଟ ହେଲେ କୃଷକମାନଙ୍କୁ ଆର୍ଥିକ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-5348',
            website: 'https://pmfby.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 18,
            name: { en: 'e-NAM (National Agriculture Market) Phase 2', od: 'ଇ-ନାମ୍ (ଜାତୀୟ କୃଷି ବଜାର) ପର୍ଯ୍ୟାୟ 2' },
            category: 'marketing',
            icon: TrendingUp,
            color: 'bg-indigo-500',
            benefit: { en: 'Better price discovery for produce', od: 'ଉତ୍ପାଦ ପାଇଁ ଉନ୍ନତ ମୂଲ୍ୟ' },
            eligibility: { en: 'All farmers, traders, FPOs', od: 'ସମସ୍ତ ଚାଷୀ, ବ୍ୟବସାୟୀ, FPO' },
            description: { en: 'Pan-India electronic trading portal networks existing APMC mandis.', od: 'ପ୍ୟାନ୍-ଇଣ୍ଡିଆ ଇଲେକ୍ଟ୍ରୋନିକ୍ ଟ୍ରେଡିଂ ପୋର୍ଟାଲ୍।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-1468',
            website: 'https://enam.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 19,
            name: { en: 'Gramin Bhandaran Yojana Phase 2', od: 'ଗ୍ରାମୀଣ ଭଣ୍ଡାର ଯୋଜନା ପର୍ଯ୍ୟାୟ 2' },
            category: 'storage',
            icon: Warehouse,
            color: 'bg-slate-700',
            benefit: { en: 'Capital investment subsidy for rural godowns', od: 'ଗ୍ରାମୀଣ ଗୋଦାମ ପାଇଁ ପୁଞ୍ଜି ବିନିଯୋଗ ସବସିଡି' },
            eligibility: { en: 'Farmers, groups, NGOs, companies', od: 'କୃଷକ, ଗୋଷ୍ଠୀ, NGO' },
            description: { en: 'Creation of scientific storage capacity in rural areas to meet requirements of farmers.', od: 'ଗ୍ରାମାଞ୍ଚଳରେ ବୈଜ୍ଞାନିକ ସଂରକ୍ଷଣ କ୍ଷମତା ସୃଷ୍ଟି।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-2755',
            website: 'https://nabard.org',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 20,
            name: { en: 'Skill Training for Rural Youth (STRY) Phase 2', od: 'ଗ୍ରାମୀଣ ଯୁବକମାନଙ୍କ ପାଇଁ ଦକ୍ଷତା ପ୍ରଶିକ୍ଷଣ (STRY) ପର୍ଯ୍ୟାୟ 2' },
            category: 'training',
            icon: BookOpen,
            color: 'bg-pink-600',
            benefit: { en: 'Free skill training in agri-based vocations', od: 'କୃଷି ଭିତ୍ତିକ ବୃତ୍ତିରେ ମାଗଣା ଦକ୍ଷତା ତାଲିମ' },
            eligibility: { en: 'Rural youth above 18 years', od: '18 ବର୍ଷରୁ ଊର୍ଦ୍ଧ୍ୱ ଗ୍ରାମୀଣ ଯୁବକ' },
            description: { en: 'Imparting skill-based training to rural youth to promote employment in agriculture.', od: 'କୃଷି କ୍ଷେତ୍ରରେ ନିଯୁକ୍ତିକୁ ପ୍ରୋତ୍ସାହିତ କରିବା ପାଇଁ ପ୍ରଶିକ୍ଷଣ।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-2770',
            website: 'https://manage.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 21,
            name: { en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi) Phase 3', od: 'PM-KISAN (ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି) ପର୍ଯ୍ୟାୟ 3' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-green-600',
            benefit: { en: '₹6,000/year (₹2,000 every 4 months)', od: '₹6,000/ବର୍ଷ (ପ୍ରତି 4 ମାସରେ ₹2,000)' },
            eligibility: { en: 'All landholding farmers', od: 'ସମସ୍ତ ଜମିବାଡି ଥିବା କୃଷକ' },
            description: { en: 'Direct income support to all landholding farmers to supplement their financial needs.', od: 'କୃଷକମାନଙ୍କ ଆର୍ଥିକ ଆବଶ୍ୟକତା ପୂରଣ ପାଇଁ ସିଧାସଳଖ ଆୟ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-8358',
            website: 'https://pmkisan.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 22,
            name: { en: 'Odisha KALIA Scheme Phase 3', od: 'ଓଡ଼ିଶା କାଳିଆ ଯୋଜନା (KALIA Scheme) ପର୍ଯ୍ୟାୟ 3' },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-blue-600',
            benefit: { en: '₹10,000/year for cultivation', od: 'ଚାଷ ପାଇଁ ବର୍ଷକୁ ₹10,000' },
            eligibility: { en: 'Small & marginal farmers, landless laborers in Odisha', od: 'କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀ, ଭୂମିହୀନ ଶ୍ରମିକ' },
            description: { en: 'Financial assistance to farmers for agricultural activities and livelihood.', od: 'କୃଷି କାର୍ଯ୍ୟ ଏବଂ ଜୀବିକା ନିର୍ବାହ ପାଇଁ ଚାଷୀଙ୍କୁ ଆର୍ଥିକ ସହାୟତା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-5618',
            website: 'https://kalia.odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 23,
            name: { en: 'Biju Krushak Kalyan Yojana (BKKY) Phase 3', od: 'ବିଜୁ କୃଷକ କଲ୍ୟାଣ ଯୋଜନା (BKKY) ପର୍ଯ୍ୟାୟ 3' },
            category: 'insurance',
            icon: Shield,
            color: 'bg-purple-600',
            benefit: { en: 'Health insurance up to ₹1 Lakh', od: '₹1 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା' },
            eligibility: { en: 'Farmers of Odisha', od: 'ଓଡ଼ିଶାର କୃଷକ ମାନେ' },
            description: { en: 'Health insurance coverage for farmers and their families.', od: 'କୃଷକ ଏବଂ ସେମାନଙ୍କ ପରିବାର ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ବୀମା ଆବରଣ।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-8010',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 24,
            name: { en: 'Mukhyamantri Krushi Udyog Yojana Phase 3', od: 'ମୁଖ୍ୟମନ୍ତ୍ରୀ କୃଷି ଉଦ୍ୟୋଗ ଯୋଜନା ପର୍ଯ୍ୟାୟ 3' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-orange-600',
            benefit: { en: 'Subsidy up to 50% for agro-industries', od: 'କୃଷି ଶିଳ୍ପ ପାଇଁ 50% ପର୍ଯ୍ୟନ୍ତ ସବସିଡି' },
            eligibility: { en: 'Agri-entrepreneurs, FPOs', od: 'କୃଷି ଉଦ୍ୟୋଗୀ, FPO' },
            description: { en: 'Encouraging establishment of commercial agri-enterprises.', od: 'ବାଣିଜ୍ୟିକ କୃଷି ଉଦ୍ୟୋଗ ପ୍ରତିଷ୍ଠାକୁ ପ୍ରୋତ୍ସାହିତ କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-8360',
            website: 'https://apicol.nic.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },

        {
            id: 25,
            name: { en: 'Jalanidhi Scheme Phase 3', od: 'ଜଳନିଧି ଯୋଜନା ପର୍ଯ୍ୟାୟ 3' },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-teal-600',
            benefit: { en: 'Subsidy on borewells and pumpsets', od: 'ବୋରୱେଲ ଏବଂ ପମ୍ପସେଟ୍ ଉପରେ ସବସିଡି' },
            eligibility: { en: 'Farmers with minimum land holding', od: 'ସର୍ବନିମ୍ନ ଜମି ଥିବା କୃଷକ' },
            description: { en: 'Creating additional irrigation potential for farmers.', od: 'କୃଷକମାନଙ୍କ ପାଇଁ ଅତିରିକ୍ତ ଜଳସେଚନ ସୁବିଧା ସୃଷ୍ଟି କରିବା।' },
            documents: [
                { en: 'Aadhaar Card', od: 'ଆଧାର କାର୍ଡ' },
                { en: 'Bank Passbook', od: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍' },
                { en: 'Passport Size Photo', od: 'ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ' }
            ],
            steps: [
                { en: 'Visit Official Website', od: 'ଅଫିସିଆଲ୍ ୱେବସାଇଟ୍ ପରିଦର୍ଶନ କରନ୍ତୁ' },
                { en: 'Fill Application Form', od: 'ଆବେଦନ ଫର୍ମ ପୂରଣ କରନ୍ତୁ' },
                { en: 'Submit Required Documents', od: 'ଆବଶ୍ୟକୀୟ କାଗଜପତ୍ର ଦାଖଲ କରନ୍ତୁ' }
            ],
            helpline: '1800-180-8021',
            website: 'https://odisha.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        }
    ];

    const categories = [
        { id: 'all', name: { en: 'All Schemes', od: 'ସମସ୍ତ ଯୋଜନା' }, icon: Landmark },
        { id: 'financial', name: { en: 'Financial', od: 'ଆର୍ଥିକ' }, icon: IndianRupee },
        { id: 'insurance', name: { en: 'Insurance', od: 'ବୀମା' }, icon: Shield },
        { id: 'agricultural', name: { en: 'Agriculture', od: 'କୃଷି' }, icon: Sprout },
        { id: 'training', name: { en: 'Training', od: 'ପ୍ରଶିକ୍ଷଣ' }, icon: BookOpen },
        { id: 'marketing', name: { en: 'Marketing', od: 'ବିପଣନ' }, icon: TrendingUp },
        { id: 'storage', name: { en: 'Storage', od: 'ଭଣ୍ଡାର' }, icon: Warehouse }
    ];

    const filteredSchemes = schemes.filter(scheme => {
        const sName = getVal(scheme.name);
        const sDesc = getVal(scheme.description);
        const matchesSearch = sName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sDesc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === 'all' || scheme.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl">
                                <Landmark className="w-5 h-5 text-white" />
                            </div>
                            {getVal(ui.title)}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                            {getVal(ui.subtitle)}
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 px-6 py-3 rounded-2xl border border-green-200 dark:border-green-800">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <div>
                            <p className="text-xs font-bold text-green-600 uppercase">Available Now</p>
                            <p className="text-sm font-black text-green-700 dark:text-green-400">{schemes.length} {getVal(ui.activeSchemes)}</p>
                        </div>
                    </div>
                </div>

                {/* Integration Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-indigo-900/20"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">New Integration</span>
                                <span className="flex items-center gap-1 text-xs font-bold text-indigo-100"><ShieldCheck className="w-3 h-3" /> Official Partner</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black mb-2">Odisha Service Point</h3>
                            <p className="text-indigo-100 font-medium max-w-xl">
                                Direct application gateway for exclusive farmer services. Collaborate and apply for multiple state schemes in one place.
                            </p>
                        </div>
                        <a
                            href="https://kalia.odisha.gov.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3.5 rounded-xl font-black shadow-lg hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap"
                        >
                            Visit Service Point <ExternalLink className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder={getVal(ui.searchPlaceholder)}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setFilterCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${filterCategory === cat.id
                                    ? 'bg-primary-600 text-white shadow-lg'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {getVal(cat.name)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSchemes.map(scheme => (
                    <motion.div
                        key={scheme.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedScheme(scheme)}
                        className="glass-card p-6 rounded-3xl cursor-pointer group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`${scheme.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                                <scheme.icon className="w-5 h-5 text-white" />
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-black mb-2 line-clamp-2">{getVal(scheme.name)}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{getVal(scheme.description)}</p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-950/30 px-3 py-2 rounded-xl">
                                <IndianRupee className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-bold text-green-700 dark:text-green-400">{getVal(scheme.benefit)}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 px-3 py-2 rounded-xl">
                                <Users className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-bold text-blue-700 dark:text-blue-400">{getVal(scheme.eligibility)}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedScheme && (
                    <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => { setSelectedScheme(null); setApplyStage('info'); }}>
                        <motion.div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative" onClick={e => e.stopPropagation()}>
                            <div className={`${selectedScheme.color} p-8 text-white relative`}>
                                <button onClick={() => { setSelectedScheme(null); setApplyStage('info'); }} className="absolute top-6 right-6 p-2 bg-white/20 rounded-xl">×</button>
                                <h2 className="text-2xl font-black">{getVal(selectedScheme.name)}</h2>
                            </div>
                            
                            {applyStage === 'info' && (
                                <div className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-green-600 uppercase">Benefit</p>
                                        <p className="font-black">{getVal(selectedScheme.benefit)}</p>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-blue-600 uppercase">Eligibility</p>
                                        <p className="font-black">{getVal(selectedScheme.eligibility)}</p>
                                    </div>
                                    <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-purple-600 uppercase">Helpline</p>
                                        <p className="font-black">{selectedScheme.helpline}</p>
                                    </div>
                                </div>

                                {selectedScheme.documents && (
                                    <div>
                                        <h3 className="font-black flex items-center gap-2 mb-3"><FileText className="w-5 h-5" /> Required Documents</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            {selectedScheme.documents.map((doc, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
                                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                                    <span className="text-sm font-bold">{getVal(doc)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {selectedScheme.steps && (
                                    <div>
                                        <h3 className="font-black flex items-center gap-2 mb-3"><BookOpen className="w-5 h-5" /> Process</h3>
                                        <div className="space-y-2">
                                            {selectedScheme.steps.map((step, i) => (
                                                <div key={i} className="flex gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                                                    <div className="w-5 h-5 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xs">{i+1}</div>
                                                    <p className="text-sm font-bold">{getVal(step)}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button onClick={() => setApplyStage('apply')} className="bg-primary-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors uppercase italic tracking-wider shadow-lg shadow-primary-500/30">
                                        {lang === 'od' ? "ଆବେଦନ କରନ୍ତୁ" : "Apply Now"} <ChevronRight className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => generatePDF(selectedScheme)} className="bg-slate-100 dark:bg-slate-800 py-4 rounded-2xl font-bold flex items-center justify-center gap-2">Download Guide <Download className="w-4 h-4" /></button>
                                </div>
                            </div>
                            )}

                            {applyStage === 'apply' && (
                                <div className="p-8 space-y-8">
                                    <button onClick={() => setApplyStage('info')} className="flex items-center gap-2 text-slate-500 font-bold mb-4 hover:text-black dark:hover:text-white transition-colors">
                                        <ChevronRight className="w-5 h-5 rotate-180" /> {lang === 'od' ? "ଫେରନ୍ତୁ" : "Back"}
                                    </button>
                                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-700">
                                        <h3 className="text-xl font-black mb-4 flex items-center gap-2"><FileText className="text-primary-600" /> Upload Documents</h3>
                                        <div className="space-y-4">
                                            {selectedScheme.documents?.map((doc, i) => (
                                                <div key={i} className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                                                    <span className="font-bold text-sm">{getVal(doc)}</span>
                                                    <button className="px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary-100 transition-colors">Upload</button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            setApplyStage('processing');
                                            setTimeout(() => setApplyStage('success'), 2000);
                                        }}
                                        className="w-full py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 uppercase italic tracking-tighter"
                                    >
                                        Submit Application
                                    </button>
                                </div>
                            )}

                            {applyStage === 'processing' && (
                                <div className="p-20 flex flex-col items-center justify-center space-y-6">
                                    <div className="w-12 h-12 border-8 border-slate-100 dark:border-slate-800 border-t-primary-600 rounded-full animate-spin"></div>
                                    <p className="text-xl font-black uppercase tracking-widest animate-pulse">Processing Application...</p>
                                </div>
                            )}

                            {applyStage === 'success' && (
                                <div className="p-16 text-center space-y-8">
                                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-2xl shadow-green-500/40 animate-bounce">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <div>
                                        <h2 className="text-4xl font-black tracking-tighter italic uppercase mb-2">{lang === 'od' ? "ଆବେଦନ ସଫଳ!" : "Application Submitted!"}</h2>
                                        <p className="text-slate-500 font-bold">Your application ID is #APP-{Math.floor(Math.random() * 90000) + 10000}</p>
                                    </div>
                                    <button onClick={() => { setSelectedScheme(null); setApplyStage('info'); }} className="w-full py-4 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl">
                                        Done
                                    </button>
                                </div>
                            )}

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GovernmentSchemes;
