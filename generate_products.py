import random
import json
import re

base_products = [
    {
        "name": "Tricyclazole 75 WP (Fungicide)", "odiaName": "ଟ୍ରାଇସାଇକ୍ଲାଜୋଲ୍ 75 WP (ଫଙ୍ଗିସାଇଡ୍)",
        "category": "Pesticides", "desc": "Best for Rice Blast. Systemic fungicide for long-lasting protection.", "odiaDesc": "ଧାନ ବ୍ଲାଷ୍ଟ ପାଇଁ ସର୍ବୋତ୍ତମ | ଦୀର୍ଘସ୍ଥାୟୀ ସୁରକ୍ଷା ପାଇଁ ପ୍ରଭାବଶାଳୀ ଫଙ୍ଗିସାଇଡ୍ |",
        "img": "/assets/products/pesticide.png"
    },
    {
        "name": "Mancozeb 75 WP (Contact)", "odiaName": "ମାନକୋଜେବ୍ 75 WP",
        "category": "Pesticides", "desc": "Broad-spectrum contact fungicide. Effective for Potato Late Blight.", "odiaDesc": "ଆଳୁ ବ୍ଲାଇଟ୍ ରୋଗ ପାଇଁ ପ୍ରଭାବଶାଳୀ | ବ୍ୟାପକ ସ୍ପର୍ଶକାରୀ ଫଙ୍ଗିସାଇଡ୍ |",
        "img": "/assets/products/pesticide.png"
    },
    {
        "name": "Imidacloprid 17.8 SL", "odiaName": "ଇମିଡାକ୍ଲୋପ୍ରିଡ୍ 17.8 SL",
        "category": "Insecticides", "desc": "Systemic insecticide for sucking pests like Aphids, Jassids, and Thrips.", "odiaDesc": "ମାଓ୍ବା, ପୋକ ଏବଂ ଫୁଲପୋକ ଭଳି ରସ ଶୋଷୁଥିବା କୀଟପତଙ୍ଗ ପାଇଁ ପ୍ରଭାବଶାଳୀ |",
        "img": "/assets/products/pesticide.png"
    },
    {
        "name": "Premium NPK 19:19:19", "odiaName": "ପ୍ରିମିୟମ୍ NPK 19:19:19",
        "category": "Fertilizers", "desc": "Water soluble fertilizer for all crops. Boosts growth and yield.", "odiaDesc": "ସମସ୍ତ ଫସଲ ପାଇଁ ଜଳରେ ଦ୍ରବୀଭୂତ ସାର | ଉତ୍ପାଦନ ବୃଦ୍ଧି କରେ |",
        "img": "/assets/products/fertilizer.png"
    },
    {
        "name": "Hybrid Paddy Seeds - CR 1014", "odiaName": "ହାଇବ୍ରିଡ୍ ଧାନ ମଞ୍ଜି - CR 1014",
        "category": "Seeds", "desc": "High-yielding variety. Resistant to major pests and diseases.", "odiaDesc": "ଅଧିକ ଅମଳ ଦେଉଥିବା ମଞ୍ଜି | ପ୍ରମୁଖ କୀଟ ଏବଂ ରୋଗକୁ ପ୍ରତିରୋଧ କରେ |",
        "img": "/assets/products/seeds.png"
    },
    {
        "name": "Kisan Power Tiller 7HP", "odiaName": "କିସାନ୍ ପାୱାର୍ ଟିଲର୍ 7HP",
        "category": "Machinery", "desc": "Powerful 7HP engine for tilling, weeding, and intercultural operations.", "odiaDesc": "ଚାଷ କରିବା ଏବଂ ଘାସ ବାହାର କରିବା ପାଇଁ ଶକ୍ତିଶାଳୀ 7HP ଇଞ୍ଜିନ୍ |",
        "img": "/assets/products/tiller.png"
    },
    {
        "name": "Heavy Duty Garden Rake", "odiaName": "ହେଭି ଡ୍ୟୁଟି ଗାର୍ଡେନ୍ ରେକ୍",
        "category": "Tools", "desc": "Forged steel head with long fiberglass handle for durability.", "odiaDesc": "ସ୍ଥାୟୀତ୍ୱ ପାଇଁ ଲମ୍ବା ହ୍ୟାଣ୍ଡେଲ ସହିତ ଶକ୍ତିଶାଳୀ ଲୁହା ରେକ୍ |",
        "img": "/assets/products/tools.png"
    },
    {
        "name": "Urea Fertilizer 50kg", "odiaName": "ୟୁରିଆ ସାର 50kg",
        "category": "Fertilizers", "desc": "High nitrogen content for vigorous plant growth.", "odiaDesc": "ଉଦ୍ଭିଦ ବୃଦ୍ଧି ପାଇଁ ଅଧିକ ନାଇଟ୍ରୋଜେନ୍ ଯୁକ୍ତ ସାର |",
        "img": "/assets/products/fertilizer.png"
    },
    {
        "name": "Tomato Seeds (Roma)", "odiaName": "ଟମାଟୋ ମଞ୍ଜି (ରୋମା)",
        "category": "Seeds", "desc": "High yield tomato seeds, perfect for Indian climate.", "odiaDesc": "ଭାରତୀୟ ଜଳବାୟୁ ପାଇଁ ଉପଯୁକ୍ତ ଅଧିକ ଅମଳ ଦେଉଥିବା ଟମାଟୋ ମଞ୍ଜି |",
        "img": "/assets/products/seeds.png"
    },
    {
        "name": "Electric Water Pump 2HP", "odiaName": "ଇଲେକ୍ଟ୍ରିକ୍ ୱାଟର ପମ୍ପ 2HP",
        "category": "Machinery", "desc": "Efficient water pump for agricultural irrigation.", "odiaDesc": "କୃଷି ଜଳସେଚନ ପାଇଁ ଦକ୍ଷ ୱାଟର ପମ୍ପ |",
        "img": "/assets/products/tiller.png"
    }
]

products = []
for i in range(1, 41):
    base = base_products[i % len(base_products)]
    mrp = random.randint(200, 20000)
    if base['category'] == 'Machinery':
        mrp = random.randint(10000, 80000)
    elif base['category'] == 'Tools':
        mrp = random.randint(100, 2000)
    elif base['category'] == 'Seeds':
        mrp = random.randint(100, 1500)
        
    discount = random.randint(5, 40)
    price = int(mrp - (mrp * discount / 100))
    stock = random.choice(['In Stock', 'In Stock', 'In Stock', 'Low Stock', 'Out of Stock'])
    
    prod_code = f"""
        {{
            id: {i},
            name: "{base['name']} - V{random.randint(1, 9)}",
            odiaName: "{base['odiaName']} - ଭର୍ସନ {random.randint(1, 9)}",
            price: {price},
            mrp: {mrp},
            discount: "{discount}% OFF",
            img: "{base['img']}",
            category: "{base['category']}",
            stock: "{stock}",
            rating: {round(random.uniform(4.0, 5.0), 1)},
            desc: "{base['desc']}",
            odiaDesc: "{base['odiaDesc']}"
        }}"""
    products.append(prod_code)

products_str = "[\n" + ",\n".join(products) + "\n    ];"

with open(r"d:\Gramai\src\pages\AgriMarket.jsx", "r", encoding="utf-8") as f:
    content = f.read()

pattern = re.compile(r"const products = \[\s*\{.*?\}\s*\];", re.DOTALL)
new_content = pattern.sub(lambda m: f"const products = {products_str}", content)

# Fix remaining marathi
new_content = new_content.replace('"राहुल पाटील"', '"ରାହୁଲ ପାଟିଲ"')
new_content = new_content.replace('"पुणे, महाराष्ट्र - ४११००१"', '"ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା - ୪୧୧୦୦୧"')

with open(r"d:\Gramai\src\pages\AgriMarket.jsx", "w", encoding="utf-8") as f:
    f.write(new_content)
    
print("Updated AgriMarket.jsx with 40 mock products and fixed Marathi labels!")
