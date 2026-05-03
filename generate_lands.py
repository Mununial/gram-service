import random
import json
import re

cities = [
    "Bhubaneswar", "Cuttack", "Puri", "Rourkela", "Berhampur", "Sambalpur", 
    "Balasore", "Bhadrak", "Baripada", "Jharsuguda", "Bargarh", "Rayagada", 
    "Phulbani", "Koraput", "Jeypore", "Malkangiri", "Nabarangpur", "Kalahandi"
]

odia_cities = {
    "Bhubaneswar": "ଭୁବନେଶ୍ୱର", "Cuttack": "କଟକ", "Puri": "ପୁରୀ", 
    "Rourkela": "ରାଉରକେଲା", "Berhampur": "ବ୍ରହ୍ମପୁର", "Sambalpur": "ସମ୍ବଲପୁର", 
    "Balasore": "ବାଲେଶ୍ୱର", "Bhadrak": "ଭଦ୍ରକ", "Baripada": "ବାରିପଦା", 
    "Jharsuguda": "ଝାରସୁଗୁଡା", "Bargarh": "ବରଗଡ", "Rayagada": "ରାୟଗଡା", 
    "Phulbani": "ଫୁଲବାଣୀ", "Koraput": "କୋରାପୁଟ", "Jeypore": "ଜୟପୁର", 
    "Malkangiri": "ମାଲକାନଗିରି", "Nabarangpur": "ନବରଙ୍ଗପୁର", "Kalahandi": "କଳାହାଣ୍ଡି"
}

names = [
    "Ramesh Patra", "Bikram Mohanty", "Suresh Das", "Manas Sahoo", "Tapan Nayak", 
    "Deepak Jena", "Bijay Barik", "Amit Pradhan", "Satyajit Biswal", "Prabhat Tripathy"
]

odia_names = {
    "Ramesh Patra": "ରମେଶ ପାତ୍ର", "Bikram Mohanty": "ବିକ୍ରମ ମହାନ୍ତି", "Suresh Das": "ସୁରେଶ ଦାସ",
    "Manas Sahoo": "ମାନସ ସାହୁ", "Tapan Nayak": "ତପନ ନାୟକ", "Deepak Jena": "ଦୀପକ ଜେନା",
    "Bijay Barik": "ବିଜୟ ବାରିକ", "Amit Pradhan": "ଅମିତ ପ୍ରଧାନ", "Satyajit Biswal": "ସତ୍ୟଜିତ ବିଶ୍ୱାଳ",
    "Prabhat Tripathy": "ପ୍ରଭାତ ତ୍ରିପାଠୀ"
}

types = [
    ("Irrigated (Canal)", "ଜଳସେଚିତ (କେନାଲ)"),
    ("Rainfed", "ବର୍ଷା ଉପରେ ନିର୍ଭରଶୀଳ"),
    ("Irrigated (Pump)", "ଜଳସେଚିତ (ପମ୍ପ)"),
    ("Orchard Land", "ଫଳ ବଗିଚା ଜମି")
]

soils = [
    ("Black Soil", "କଳା ମାଟି"),
    ("Red Soil", "ଲାଲ୍ ମାଟି"),
    ("Clayey Soil", "ଚିକ୍କଣ ମାଟି"),
    ("Alluvial Soil", "ପଟୁ ମାଟି")
]

features_list = [
    [("Near Canal", "କେନାଲ ପାଖରେ"), ("Fencing Done", "ବାଡ ବୁଲାଯାଇଛି"), ("Road Access", "ରାସ୍ତା ସୁବିଧା")],
    [("Tube Well", "ଟ୍ୟୁବ୍ ୱେଲ୍"), ("Store House", "ଷ୍ଟୋର୍ ହାଉସ୍"), ("Near Market", "ବଜାର ପାଖରେ")],
    [("Organic Certified", "ଜୈବିକ ପ୍ରମାଣିତ"), ("Solar Pump", "ସୌର ପମ୍ପ")],
    [("Highway Touch", "ରାଜପଥ ନିକଟରେ"), ("Godown", "ଗୋଦାମ")]
]

images = [
    "/assets/lands/paddy.png",
    "/assets/lands/farmhouse.png",
    "/assets/lands/irrigated.png"
]

lands = []
for i in range(1, 41): # 40 properties!
    city = random.choice(cities)
    name = random.choice(names)
    area = round(random.uniform(1.0, 15.0), 1)
    type_obj = random.choice(types)
    soil_obj = random.choice(soils)
    price = random.choice([5000, 8000, 10000, 12000, 15000, 18000, 20000, 25000])
    feats = random.choice(features_list)
    img = random.choice(images)
    
    land_code = f"""
        {{
            id: 'l{i}',
            owner: '{name}',
            odiaOwner: '{odia_names[name]}',
            location: '{city} Outskirts',
            odiaLocation: '{odia_cities[city]} ଉପକଣ୍ଠ',
            area: '{area} Acres',
            odiaArea: '{area} ଏକର',
            type: '{type_obj[0]}',
            odiaType: '{type_obj[1]}',
            soil: '{soil_obj[0]}',
            odiaSoil: '{soil_obj[1]}',
            price: {price},
            image: '{img}',
            features: {json.dumps([f[0] for f in feats], ensure_ascii=False)},
            odiaFeatures: {json.dumps([f[1] for f in feats], ensure_ascii=False)},
            rating: {round(random.uniform(4.0, 5.0), 1)},
            status: 'Available'
        }}"""
    lands.append(land_code)

lands_str = "[\n" + ",\n".join(lands) + "\n    ];"

with open(r"d:\Gramai\src\pages\LandLease.jsx", "r", encoding="utf-8") as f:
    content = f.read()

pattern = re.compile(r"const lands = \[\s*\{.*?\}\s*\];", re.DOTALL)
new_content = pattern.sub(lambda m: f"const lands = {lands_str}", content)

with open(r"d:\Gramai\src\pages\LandLease.jsx", "w", encoding="utf-8") as f:
    f.write(new_content)
    
print("Updated LandLease.jsx with 40 mock properties!")
