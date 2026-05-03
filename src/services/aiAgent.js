import { schemes, cropEstimates, diseases, ODISHA_VILLAGES } from '../data/mockDB';

/**
 * GramAI Govt Buddy - Core Agent Logic
 * Implements the Core Agent Loop and provides access to simulated tools/APIs.
 */

// 1. Tool: Weather API (Simulated)
const getWeather = (region = "Bhubaneswar") => {
    // Basic seasonal logic for Odisha
    const month = new Date().getMonth();
    let condition = "Clear";
    let temp = 32;
    let humidity = 40;
    let rainfall = 0;

    if (month >= 5 && month <= 8) { // Monsoon (June-Sept)
        condition = "Cloudy with Rainfall";
        temp = 28;
        humidity = 85;
        rainfall = Math.floor(Math.random() * 50) + 10;
    } else if (month >= 2 && month <= 4) { // Summer
        condition = "Sunny & Dry";
        temp = 38;
        humidity = 20;
        rainfall = 2;
    } else { // Winter
        condition = "Cool & Clear";
        temp = 22;
        humidity = 45;
        rainfall = 5;
    }

    return { region, condition, temp, humidity, rainfall, lastUpdated: new Date().toISOString() };
};

// 2. Tool: Market Price API (Simulated)
const getMarketPrice = (cropName) => {
    const crop = cropEstimates.find(c => 
        c.name.english.toLowerCase().includes(cropName.toLowerCase()) ||
        c.name.hindi.toLowerCase().includes(cropName.toLowerCase()) ||
        c.name.odia.toLowerCase().includes(cropName.toLowerCase())
    );

    if (!crop) return null;

    // Simulate price fluctuation +/- 10%
    const fluctuation = (Math.random() * 0.2) - 0.1;
    const currentPrice = Math.floor(crop.msp * (1 + fluctuation));
    
    return {
        name: crop.name.english,
        msp: crop.msp,
        currentPrice: currentPrice,
        trend: fluctuation > 0 ? "Rising" : "Falling",
        avgYield: crop.avgYield
    };
};

// 3. Tool: Government Schemes Data
const getRelevantSchemes = (query) => {
    const lowerQuery = query.toLowerCase();
    return schemes.filter(s => 
        s.name.toLowerCase().includes(lowerQuery) || 
        s.eligibility.toLowerCase().includes(lowerQuery) ||
        s.process.toLowerCase().includes(lowerQuery)
    ).slice(0, 3);
};

// 4. Tool: Financial Calculator
const calculateRoi = (cropName, landSize = 1) => {
    const crop = cropEstimates.find(c => 
        c.name.english.toLowerCase().includes(cropName.toLowerCase())
    );

    if (!crop) return null;

    const costs = Object.values(crop.details).reduce((sum, item) => sum + (item.qty * item.rate), 0);
    const totalCost = costs * landSize;
    const totalYield = crop.avgYield * landSize;
    const revenue = totalYield * crop.msp; // Using MSP for revenue calculation
    const profit = revenue - totalCost;
    const roi = ((profit / totalCost) * 100).toFixed(1);

    return { totalCost, revenue, profit, roi, totalYield };
};

// 5. Tool: Crop Disease Model (Simulated reasoning)
const detectDisease = (symptoms) => {
    const lowerSymptoms = symptoms.toLowerCase();
    const match = diseases.find(d => 
        lowerSymptoms.includes(d.name.toLowerCase()) || 
        d.prevention.toLowerCase().includes(lowerSymptoms)
    );
    return match || null;
};

// 6. Tool: Ollama Local LLM Integration
const callOllama = async (prompt) => {
    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3', // Default local model
                prompt: prompt,
                stream: false,
                format: 'json'
            })
        });

        if (!response.ok) throw new Error('Ollama not available');
        
        const data = await response.json();
        return JSON.parse(data.response);
    } catch (error) {
        console.warn("Ollama connection failed, falling back to Rules Engine:", error.message);
        return null;
    }
};

// 7. Logic: Core Agent Loop
export const processAgentQuery = async (query, lang = 'en', location = "Bhubaneswar") => {
    const lowerQuery = query.toLowerCase();
    
    // STEP 1: Understand problem deeply
    // Identify intent: crop_selection, market_check, disease_check, scheme_info, etc.
    let intent = "general";
    if (lowerQuery.includes("should i grow") || lowerQuery.includes("which crop") || lowerQuery.includes("plant")) intent = "selection";
    else if (lowerQuery.includes("price") || lowerQuery.includes("mandi") || lowerQuery.includes("sell")) intent = "market";
    else if (lowerQuery.includes("scheme") || lowerQuery.includes("yojana") || lowerQuery.includes("benefit")) intent = "scheme";
    else if (lowerQuery.includes("disease") || lowerQuery.includes("spots") || lowerQuery.includes("leaf")) intent = "disease";
    else if (lowerQuery.includes("profit") || lowerQuery.includes("cost") || lowerQuery.includes("earn")) intent = "finance";

    // STEP 2: Decide tools & Get Data
    const weather = getWeather(location);
    const schemesData = getRelevantSchemes(query);
    
    // STEP 3 & 4: Simulate/Use tool outputs & Analyze
    let finalDecision = "";
    let reasoning = "";
    let risks = "";
    let actionSteps = [];
    let extraSuggestion = "";

    if (intent === "selection") {
        // Example: "Should I grow Paddy?"
        const cropsToAnalyze = ["paddy", "cotton", "wheat", "sugarcane"];
        const selectedCrop = cropsToAnalyze.find(c => lowerQuery.includes(c)) || "Paddy";
        const market = getMarketPrice(selectedCrop);
        const finance = calculateRoi(selectedCrop, 5); // Assume 5 acres

        if (weather.rainfall > 30) {
            finalDecision = `Grow ${selectedCrop.toUpperCase()} this season.`;
            reasoning = `Predicted rainfall is ${weather.rainfall}mm, which is ideal for ${selectedCrop}. Market prices are currently ${market.trend} at ₹${market.currentPrice}/qtl.`;
            risks = "Heavy rainfall might cause waterlogging if drainage is poor.";
            actionSteps = [
                "Test soil moisture",
                "Purchase high-quality seeds",
                "Apply for Fasal Bima Scheme"
            ];
            extraSuggestion = "Apply for 'Pradhan Mantri Fasal Bima Yojana' to cover climate risks.";
        } else {
            finalDecision = "Wait for better rain or choose a low-water crop.";
            reasoning = `Rainfall is only ${weather.rainfall}mm. Market for crops like Wheat is better at current low moisture.`;
            risks = "Potential water scarcity.";
        }

        // --- OLLAMA OVERRIDE ---
        const ollamaPrompt = `You are "GramAI Govt Buddy". Analyze this:
        - Query: "${query}"
        - Weather: ${JSON.stringify(weather)}
        - Market: ${JSON.stringify(market)}
        - ROI: ${JSON.stringify(finance)}
        - Schemes: ${JSON.stringify(schemesData)}
        
        Return a JSON with: decision, reasoning, risks, actionSteps (array of strings), extraSuggestion. Use short, simple English for rural farmers.`;
        
        const aiResponse = await callOllama(ollamaPrompt);
        if (aiResponse) return aiResponse;
    } else if (intent === "market") {
        const cropsToAnalyze = ["paddy", "cotton", "wheat", "sugarcane"];
        const selectedCrop = cropsToAnalyze.find(c => lowerQuery.includes(c)) || "Cotton";
        const market = getMarketPrice(selectedCrop);
        
        finalDecision = market.trend === "Rising" 
            ? `HOLD your ${selectedCrop.toUpperCase()} stock for 2 more weeks.` 
            : `SELL your ${selectedCrop.toUpperCase()} stock immediately.`;
        
        reasoning = `Market price is ₹${market.currentPrice}/qtl (MSP is ₹${market.msp}). Trend is ${market.trend}. Historical data suggests prices peak late month.`;
        risks = "Market volatility due to global import/export changes.";
        actionSteps = [
            `Check nearest Mandi price for ${selectedCrop}`,
            "Ensure proper moisture control in storage",
            "Monitor news on export duties"
        ];
        extraSuggestion = "Use E-NAM portal for better direct market access.";
    } else if (intent === "disease") {
        const disease = detectDisease(query);
        if (disease) {
            finalDecision = `Likely ${disease.name}.`;
            reasoning = `Based on symptoms, there is a High confidence match. Expected yield loss if untreated: ${disease.loss}%.`;
            risks = "Spread to nearby farms if not isolated.";
            actionSteps = [
                `Apply ${disease.treatment} immediately`,
                "Remove and burn infected leaves",
                "Consult local Agri-officer"
            ];
            extraSuggestion = "Buy medicine via GramAI Market for 20% cashback.";
        } else {
            finalDecision = "Symptoms are unclear.";
            reasoning = "I need more details about leaf spots or color.";
            actionSteps = ["Use the AI Crop Scan feature for higher accuracy"];
        }
    } else if (intent === "scheme") {
        finalDecision = "Apply for relevant schemes now.";
        reasoning = `Found ${schemesData.length} schemes matching your needs.`;
        actionSteps = schemesData.map(s => `Apply for ${s.name}`);
        extraSuggestion = "Visit the Government Schemes page for documentation details.";
    } else {
        // General query handled by keyword matching fallback
        return null; 
    }

    // Format output exactly as required
    return {
        decision: finalDecision,
        reasoning,
        risks,
        actionSteps,
        extraSuggestion
    };
};
