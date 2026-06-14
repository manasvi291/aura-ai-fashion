'''style_mapper.py

Utility to translate gender and skin‑tone into a list of style keyword tags.
The mapping is deliberately simple for the demo – you can extend it later.

Examples
---------
>>> map_to_style_tags('Male', 'Medium')
['Casual', 'Denim']
>>> map_to_style_tags('Female', 'Light')
['Elegant', 'Floral']
'''

from __future__ import annotations
from typing import List

def map_to_style_tags(gender: str, skin_tone: str) -> List[str]:
    """Return a list of style keywords based on gender and skin tone.

    The function uses a few handcrafted rules:
    * Male → prefers "Casual", "Denim", "Sporty".
    * Female → prefers "Elegant", "Floral", "Boho".
    * Skin tones influence colour‑focused tags:
        - Very Light / Light → "Pastel"
        - Medium / Tan → "Earthy"
        - Dark / Very Dark → "Rich"
    The returned list merges gender and tone tags, removes duplicates, and
    preserves a deterministic order.
    """
    gender_map = {
        "Male": ["Casual", "Denim", "Sporty"],
        "Female": ["Elegant", "Floral", "Boho"],
    }
    tone_map = {
        "Very Light": ["Pastel"],
        "Light": ["Pastel"],
        "Medium": ["Earthy"],
        "Tan": ["Earthy"],
        "Dark": ["Rich"],
        "Very Dark": ["Rich"],
    }
    tags = []
    tags.extend(gender_map.get(gender, []))
    tags.extend(tone_map.get(skin_tone, []))
    # Preserve order, drop duplicates
    seen = set()
    uniq_tags = []
    for t in tags:
        if t not in seen:
            uniq_tags.append(t)
            seen.add(t)
    return uniq_tags
