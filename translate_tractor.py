import re

with open(r"d:\Gramai\src\pages\TractorBooking.jsx", "r", encoding="utf-8") as f:
    content = f.read()

# Replace 'mr:' with 'od:' across the file
content = re.sub(r"\bmr\s*:", "od:", content)

# ─── Static Demo Data ───────────────────────────────────
# DRIVER
content = content.replace("'राजू पाटील'", "'ରାଜୁ ପାଟିଲ'")
content = content.replace("'महिंद्रा ५७५ DI'", "'ମହିନ୍ଦ୍ରା 575 DI'")
content = content.replace("'८ वर्षे'", "'8 ବର୍ଷ'")
content = content.replace("'२.३ किमी'", "'2.3 କିମି'")

# ALL_MACHINES
content = content.replace("'रोटाव्हेटर'", "'ରୋଟାଭେଟର'")
content = content.replace("'१० मिनिटे'", "'10 ମିନିଟ୍'")
content = content.replace("'सर्वाधिक बुकिंग'", "'ସର୍ବାଧିକ ବୁକିଂ'")
content = content.replace("'भात शेतीसाठी सर्वोत्तम'", "'ଧାନ ଚାଷ ପାଇଁ ସର୍ବୋତ୍ତମ'")

content = content.replace("'कल्टिव्हेटर'", "'କଲ୍ଟିଭେଟର'")
content = content.replace("'१५ मिनिटे'", "'15 ମିନିଟ୍'")
content = content.replace("'स्वस्त'", "'ଶସ୍ତା'")
content = content.replace("'माती मोकळी करण्यासाठी'", "'ମାଟି ହାଲୁକା କରିବା ପାଇଁ'")

content = content.replace("'नांगर'", "'ଲଙ୍ଗଳ'")
content = content.replace("'२० मिनिटे'", "'20 ମିନିଟ୍'")
content = content.replace("'अवजड काम'", "'କଠିନ କାମ'")
content = content.replace("'कडक जमिनीसाठी खोल नांगरणी'", "'କଠିନ ଜମି ପାଇଁ ଗଭୀର ହଳ'")

content = content.replace("'लेझर लेव्हलर'", "'ଲେଜର ଲେଭେଲର'")
content = content.replace("'१ दिवस'", "'1 ଦିନ'")
content = content.replace("'प्रीमियम'", "'ପ୍ରିମିୟମ୍'")
content = content.replace("'जमीन समतल करण्यासाठी'", "'ଜମି ସମତଳ କରିବା ପାଇଁ'")

# CATEGORIES
content = content.replace("'जमीन तयारी'", "'ଜମି ପ୍ରସ୍ତୁତି'")
content = content.replace("'पेरणी'", "'ବୁଣିବା'")
content = content.replace("'स्वयंचलित बी पेरणे'", "'ଅଟୋ ସିଡ୍ ଡ୍ରିଲ୍'")
content = content.replace("'३० मिनिटे'", "'30 ମିନିଟ୍'")
content = content.replace("'अचूक'", "'ସଠିକ୍'")
content = content.replace("'समान बियाणे लागवड'", "'ସମାନ ମଞ୍ଜି ବୁଣିବା'")

content = content.replace("'कापणी'", "'ଅମଳ'")
content = content.replace("'कम्बाइन हार्वेस्टर'", "'କମ୍ବାଇନ୍ ହାର୍ଭେଷ୍ଟର'")
content = content.replace("'४५ मिनिटे'", "'45 ମିନିଟ୍'")
content = content.replace("'नंबर १'", "'ନମ୍ବର 1'")
content = content.replace("'गहू आणि भात कापणी'", "'ଗହମ ଏବଂ ଧାନ ଅମଳ'")

# t_ui replacements
mr_ui = """od: {
        rentTractor: 'ଟ୍ରାକ୍ଟର ଭଡାରେ ନିଅନ୍ତୁ', nearbyProviders: 'ନିକଟସ୍ଥ ପ୍ରଦାନକାରୀ ଉପଲବ୍ଧ', findMachinery: 'ମେସିନାରୀ ଖୋଜନ୍ତୁ',
        useGPS: 'ବର୍ତ୍ତମାନର ଜିପିଏସ୍ ବ୍ୟବହାର କରନ୍ତୁ', villagePlaceholder: 'ଗାଁ ନାମ ଲେଖନ୍ତୁ', plotPlaceholder: 'ପ୍ଲଟ୍ ନମ୍ବର / ଲ୍ୟାଣ୍ଡମାର୍କ',
        groupBooking: 'ଛୋଟ ଜମି ଗ୍ରୁପ୍ ବୁକିଂ (-20%)', groupHelp: 'ଇନ୍ଧନ ଖର୍ଚ୍ଚ ବଞ୍ଚାଇବାକୁ ପଡୋଶୀମାନଙ୍କ ସହିତ ବୁକ୍ କରନ୍ତୁ',
        selectService: 'ସେବା ବାଛନ୍ତୁ', chooseNearby: 'ନିକଟସ୍ଥ ମେସିନାରୀ ବାଛନ୍ତୁ', paymentMethod: 'ପେମେଣ୍ଟ ପ୍ରଣାଳୀ',
        cashUPI: 'ନଗଦ / UPI', kisanCredit: 'କିଷାନ କ୍ରେଡିଟ୍ / ପରେ ଦିଅନ୍ତୁ', payLaterDesc: 'ଅମଳ ପରେ ଦିଅନ୍ତୁ (0% ସୁଧ)',
        total: 'ମୋଟ', finding: 'ନିକଟତମ ପ୍ରଦାନକାରୀଙ୍କୁ ଖୋଜୁଛି...', matching: 'ନିକଟସ୍ଥ ଅପରେଟରଙ୍କ ସହ ସଂଯୋଗ କରାଯାଉଛି',
        arriving: 'ଟ୍ରାକ୍ଟର ଆସୁଛି!', eta: 'ସମୟ', dist: 'ଦୂରତା', complete: 'ସେବା ସମ୍ପୂର୍ଣ୍ଣ ହେଲା!',
        download: 'ରସିଦ ଡାଉନଲୋଡ୍ କରନ୍ତୁ', bookNew: 'ନୂଆ ସେବା ବୁକ୍ କରନ୍ତୁ', report: 'ଅଭିଯୋଗ କରନ୍ତୁ',
        joining: 'ନିକଟସ୍ଥ ଟ୍ରାକ୍ଟର ଗୋଷ୍ଠୀରେ ଯୋଗ ଦିଆଯାଉଛି...', groupActive: 'ଗ୍ରୁପ୍ ସକ୍ରିୟ: 4 ପଡୋଶୀ ଅନଲାଇନ୍',
        serviceStarted: 'ସେବା ଆରମ୍ଭ ହେଲା', workProgress: 'କ୍ଷେତ କାର୍ଯ୍ୟ ପ୍ରଗତି', minsLeft: 'ମିନିଟ୍ ବାକି ଅଛି',
        loc_fixed: '📍 ଜିପିଏସ୍ ଟ୍ରାକିଂ ସକ୍ରିୟ', callFeedbackTitle: 'କଲ୍ ଫିଡବ୍ୟାକ୍', didPickUp: 'କଣ ପ୍ରଦାନକାରୀ କଲ୍ ଉଠାଇଲେ?',
        isComing: 'ରାଜୁ ଭାଇ ଆସୁଛନ୍ତି କି?', driverStatus: 'ଡ୍ରାଇଭର ସ୍ଥିତି', coming: 'ହଁ, ଆସୁଛନ୍ତି',
        notPicking: 'ଉଠାଉ ନାହାଁନ୍ତି', busy: 'ବ୍ୟସ୍ତ / ପହଞ୍ଚ ବାହାରେ', lateReply: 'ଆହୁରି ଅପେକ୍ଷା କରିବାକୁ କହିଛନ୍ତି',
        submit: 'ଫିଡବ୍ୟାକ୍ ଦିଅନ୍ତୁ',
        startWorkPrompt: 'ରାଜୁ ଭାଇ ଆପଣଙ୍କ କ୍ଷେତରେ ପହଞ୍ଚିବା ପରେ ହିଁ ଆରମ୍ଭ କରନ୍ତୁ',
        finishWorkPrompt: 'ଆପଣଙ୍କ ପ୍ଲଟରେ କାମ ସରିବା ପରେ ଫିନିସ୍ ଦବାନ୍ତୁ',
        startWorkBtn: 'ଏବେ କାମ ଆରମ୍ଭ କରନ୍ତୁ →',
        finishWorkBtn: 'କାମ ଶେଷ ଏବଂ ନିଶ୍ଚିତ କରନ୍ତୁ',
        landSize: 'ଜମି ଆକାର',
        acre: 'ଏକର',
        guntha: 'ଗୁଣ୍ଠ',
        estTime: 'ଆନୁମାନିକ ସମୟ',
        estCost: 'ଆନୁମାନିକ ଖର୍ଚ୍ଚ',
        finalBill: 'ଅନ୍ତିମ ବିଲ୍ ସାରାଂଶ',
        rate: 'ହାର',
        timeSpent: 'ଖର୍ଚ୍ଚ ହୋଇଥିବା ସମୟ',
        rateService: 'ସେବା କିପରି ଥିଲା?'
    }"""

# Since we blindly replaced mr: with od:, we just need to replace the od: block
pattern = re.compile(r"od:\s*\{.*?\}", re.DOTALL)
content = pattern.sub(mr_ui, content, count=1)  # Only replace the one in t_ui

# Some strings deep in logic:
content = content.replace("📍 अचूक रिअल-टाइम लोकेशन शोधत आहे...", "📍 ସଠିକ୍ ରିଅଲ୍-ଟାଇମ୍ ଲୋକେସନ୍ ଖୋଜୁଛି...")
content = content.replace("GPS सापडले नाही, कृपया नोंद करा", "ଜିପିଏସ୍ ମିଳିଲା ନାହିଁ, ଦୟାକରି ଠିକଣା ପ୍ରବେଶ କରନ୍ତୁ")
content = content.replace("अभिप्राय नोंदवला गेला", "ଫିଡବ୍ୟାକ୍ ରେକର୍ଡ ହେଲା")
content = content.replace("धन्यवाद!", "ଧନ୍ୟବାଦ!")

with open(r"d:\Gramai\src\pages\TractorBooking.jsx", "w", encoding="utf-8") as f:
    f.write(content)
    
print("Updated TractorBooking.jsx to use Odia!")
