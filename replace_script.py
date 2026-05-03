import os
import re

src_dir = r"d:\Gramai\src"

for root, _, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.js') or file.endswith('.jsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            new_content = content
            
            # Simple word replacements
            new_content = new_content.replace('Maharashtra', 'Odisha')
            new_content = new_content.replace('maharashtra', 'odisha')
            new_content = new_content.replace('Pune', 'Bhubaneswar')
            new_content = new_content.replace('Kothrud', 'Khandagiri')
            
            # Variables with Marathi -> Odia
            new_content = new_content.replace('marathiName', 'odiaName')
            new_content = new_content.replace('marathi_name', 'odia_name')
            new_content = new_content.replace('marathiArea', 'odiaArea')
            new_content = new_content.replace('marathiType', 'odiaType')
            new_content = new_content.replace('marathiSoil', 'odiaSoil')
            new_content = new_content.replace('marathiFeatures', 'odiaFeatures')
            new_content = new_content.replace('marathiLocation', 'odiaLocation')
            new_content = new_content.replace('marathiOwner', 'odiaOwner')

            new_content = new_content.replace('marathi: ', 'odia: ')
            new_content = new_content.replace("'mr'", "'od'")
            new_content = new_content.replace("=== 'mr'", "=== 'od'")
            
            # For hi -> od
            new_content = new_content.replace("'hi':", "'od':")
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated {filepath}")
