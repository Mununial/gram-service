import os
import re

directories = [r"d:\Gramai\src\pages", r"d:\Gramai\src\components"]

replacements = [
    # Explicit Lucide sizes
    (r"size=\{64\}", "size={48}"),
    (r"size=\{48\}", "size={32}"),
    (r"size=\{32\}", "size={24}"),
    (r"size=\{24\}", "size={20}"),
    
    # Tailwind icon sizes
    (r"\bw-10 h-10\b", "w-6 h-6"),
    (r"\bw-8 h-8\b", "w-6 h-6"),
    (r"\bw-6 h-6\b", "w-5 h-5"),
    
    # Large container sizes (that usually hold icons)
    (r"\bw-24 h-24\b", "w-16 h-16"),
    (r"\bw-20 h-20\b", "w-14 h-14"),
    (r"\bw-16 h-16\b", "w-12 h-12"),
]

for directory in directories:
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith(".jsx"):
                filepath = os.path.join(root, file)
                with open(filepath, "r", encoding="utf-8") as f:
                    content = f.read()
                
                original = content
                for old, new in replacements:
                    content = re.sub(old, new, content)
                
                if content != original:
                    with open(filepath, "w", encoding="utf-8") as f:
                        f.write(content)
                    print(f"Shrunk icons in: {filepath}")
