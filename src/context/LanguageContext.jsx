import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        dashboard: "Dashboard",
        rentTractor: "Rent a Tractor",
        services: "Rural Services",
        aiScan: "AI Crop Scan",
        chatbot: "Govt Buddy AI",
        wallet: "My Wallet",
        admin: "Admin Hub",
        providerHub: "Provider Hub",
        logout: "Logout",
        welcome: "Welcome back",
        recentActivities: "Recent Activities",
        notifications: "Notifications",
        upgrade: "Upgrade Hub",
        searchPlaceholder: "Search services, tractors...",
        odisha: "Odisha, India",
        emergency: "Emergency SOS",
        hireNow: "Hire Now",
        bookNow: "Book Now",
        eta: "ETA",
        total: "Total",
        logistics: "Agri Logistics",
        agriMarket: "Agri Market",
        allCategories: "All Categories",
        fertilizers: "Fertilizers",
        seeds: "Seeds",
        pesticides: "Pesticides",
        insecticides: "Insecticides",
        machinery: "Machinery",
        tools: "Tools",
        addToCart: "Add to Cart",
        buyNow: "Buy Now",
        cartTotal: "Cart Total",
        proceedToCheckout: "Proceed to Checkout",
        deliveryAddress: "Delivery Address",
        paymentHub: "Payment Hub",
        orderSuccess: "Order Placed Successfully",
        downloadReceipt: "Download Receipt",
        landLease: "Land Lease & Rent",
        listLand: "List Your Land",
        findLand: "Find land for your next crop",
        searchLocation: "Search by location...",
        acres: "Acres",
        perMonth: "per Month",
        viewDetails: "View Details",
        owner: "Owner",
        soilType: "Soil Type",
        leaseDuration: "Lease Duration",
        months: "Months",
        proceedToLease: "Proceed to Lease",
        agreement: "Lease Agreement",
    },
    od: {
        dashboard: "ଡ୍ୟାସବୋର୍ଡ",
        rentTractor: "ଟ୍ରାକ୍ଟର ଭଡାରେ ନିଅନ୍ତୁ",
        services: "ଗ୍ରାମୀଣ ସେବା",
        aiScan: "AI ଫସଲ ସ୍କାନ",
        chatbot: "ସରକାରୀ ସାଥୀ AI",
        wallet: "ମୋ ୱାଲେଟ୍",
        admin: "ଆଡମିନ୍ ହବ୍",
        providerHub: "ପ୍ରଦାନକାରୀ ହବ୍",
        logout: "ଲଗଆଉଟ୍",
        welcome: "ସ୍ୱାଗତମ",
        recentActivities: "ସାମ୍ପ୍ରତିକ ଗତିବିଧି",
        notifications: "ବିଜ୍ଞପ୍ତି",
        upgrade: "ଅପଗ୍ରେଡ୍ ହବ୍",
        searchPlaceholder: "ସେବା, ଟ୍ରାକ୍ଟର ଖୋଜନ୍ତୁ...",
        odisha: "ଓଡ଼ିଶା, ଭାରତ",
        emergency: "ଜରୁରୀକାଳୀନ ସେବା",
        hireNow: "ବର୍ତ୍ତମାନ ବୁକ୍ କରନ୍ତୁ",
        bookNow: "ବୁକ୍ କରନ୍ତୁ",
        eta: "ପହଞ୍ଚିବା ସମୟ",
        total: "ମୋଟ",
        logistics: "କୃଷି ପରିବହନ",
        agriMarket: "କୃଷି ବଜାର",
        allCategories: "ସମସ୍ତ ବର୍ଗ",
        fertilizers: "ସାର",
        seeds: "ବିହନ",
        pesticides: "କୀଟନାଶକ",
        insecticides: "କୀଟ ନିୟନ୍ତ୍ରଣ",
        machinery: "ଯନ୍ତ୍ରପାତି",
        tools: "ଉପକରଣ",
        addToCart: "କାର୍ଟରେ ଯୋଡନ୍ତୁ",
        buyNow: "ବର୍ତ୍ତମାନ କିଣନ୍ତୁ",
        cartTotal: "ମୋଟ ମୂଲ୍ୟ",
        proceedToCheckout: "ଚେକ୍ ଆଉଟ୍ କରନ୍ତୁ",
        deliveryAddress: "ବିତରଣ ଠିକଣା",
        paymentHub: "ପେମେଣ୍ଟ୍ ହବ୍",
        orderSuccess: "ଅର୍ଡର ସଫଳତାର ସହ ହୋଇଛି",
        downloadReceipt: "ରସିଦ ଡାଉନଲୋଡ୍ କରନ୍ତୁ",
        landLease: "ଜମି ଲିଜ୍ ଏବଂ ଭଡା",
        listLand: "ଆପଣଙ୍କ ଜମି ତାଲିକାଭୁକ୍ତ କରନ୍ତୁ",
        findLand: "ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ଫସଲ ପାଇଁ ଜମି ଖୋଜନ୍ତୁ",
        searchLocation: "ସ୍ଥାନ ଅନୁଯାୟୀ ଖୋଜନ୍ତୁ...",
        acres: "ଏକର",
        perMonth: "ପ୍ରତି ମାସ",
        viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ",
        owner: "ମାଲିକ",
        soilType: "ମାଟି ପ୍ରକାର",
        leaseDuration: "ଲିଜ୍ ଅବଧି",
        months: "ମାସ",
        proceedToLease: "ଲିଜ୍ ପାଇଁ ଆଗକୁ ବଢନ୍ତୁ",
        agreement: "ଲିଜ୍ ଚୁକ୍ତିନାମା",
    },
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(localStorage.getItem('gramai_lang') || 'en');

    useEffect(() => {
        localStorage.setItem('gramai_lang', lang);
    }, [lang]);

    const t = (key) => translations[lang][key] || key;

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
