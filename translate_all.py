import os
import re

src_dir = r"d:\Gramai\src"

def process_file(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    original = content
    # Replace mr: with od:
    content = re.sub(r"\bmr\s*:", "od:", content)
    
    # Common marathi replacements
    content = content.replace("महाडीबीटी", "ଓଡ଼ିଶା ଡିବିଟି")
    content = content.replace("महाराष्ट्र", "ଓଡ଼ିଶା")
    content = content.replace("मराठी", "ଓଡ଼ିଆ")
    
    # FinancialPlanning.jsx
    if "FinancialPlanning.jsx" in filepath:
        content = content.replace("'आर्थिक नियोजन'", "'ଆର୍ଥିକ ଯୋଜନା'")
        content = content.replace("'पीक कर्ज'", "'ଫସଲ ଋଣ'")
        content = content.replace("'ट्रॅक्टर कर्ज'", "'ଟ୍ରାକ୍ଟର ଋଣ'")
        content = content.replace("'विमा'", "'ବୀମା'")
        
    # FarmingSolutions.jsx
    if "FarmingSolutions.jsx" in filepath:
        content = content.replace("'शेती उपाय'", "'କୃଷି ସମାଧାନ'")
        content = content.replace("'हवामान'", "'ପାଣିପାଗ'")
        
    if content != original:
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, _, files in os.walk(src_dir):
    for file in files:
        if file.endswith(".jsx") or file.endswith(".js"):
            process_file(os.path.join(root, file))
