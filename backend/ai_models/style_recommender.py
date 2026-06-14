import urllib.parse

SKIN_TONE_ADVICE = {
    "light": {
        "tip": "Skin Tone (Light) ✨: Flatter your light complexion with soft pastels, cool blues, and emerald tones. Avoid harsh neon colors.",
        "color_pref": "pastel"
    },
    "medium": {
        "tip": "Skin Tone (Medium) ✨: Earthy colors, warm olive greens, rich mustard, and terracotta complement your medium/tan skin tone perfectly.",
        "color_pref": "olive green"
    },
    "dark": {
        "tip": "Skin Tone (Dark) ✨: Rich, vibrant jewel tones, warm gold accents, and stark whites pop beautifully against your dark skin tone.",
        "color_pref": "vibrant"
    }
}

BODY_STRUCTURE_ADVICE = {
    "hourglass_pear": {
        "tip": "Body Shape (Hourglass/Pear) ✨: Highlight your waistline! Opt for belted silhouettes, high-waisted cuts, and structured garments that follow your curves.",
        "style_pref": "high waisted"
    },
    "athletic_rectangle": {
        "tip": "Body Shape (Athletic/Rectangle) ✨: Create definition! Use layered textures, crewnecks, or cinched waistbands to build dimension and volume.",
        "style_pref": "structured"
    },
    "slim_oval": {
        "tip": "Body Shape (Slim/Oval) ✨: Prioritize clean lines! Opt for unstructured drapes, vertical patterns, and vertical seams that create an elongated silhouette.",
        "style_pref": "minimalist"
    }
}

def make_myntra_link(gender: str, base_item: str, color_pref: str = "", style_pref: str = "") -> str:
    # Combine query segments into a clean path
    parts = []
    if gender:
        parts.append(gender)
    if style_pref:
        parts.append(style_pref)
    if color_pref:
        parts.append(color_pref)
    parts.append(base_item)
    
    query = "-".join(parts).lower().replace(" ", "-").replace("'", "")
    return f"https://www.myntra.com/{query}"

def make_ajio_link(gender: str, base_item: str, color_pref: str = "", style_pref: str = "") -> str:
    # Combine query segments into an encoded search text
    parts = []
    if gender:
        parts.append(gender)
    if style_pref:
        parts.append(style_pref)
    if color_pref:
        parts.append(color_pref)
    parts.append(base_item)
    
    query = " ".join(parts).lower()
    return f"https://www.ajio.com/search/?text={urllib.parse.quote(query)}"

def get_style_recommendations(vibe_label: str, skin_tone: str = None, body_structure: str = None):
    """
    Given an AI-classified clothing vibe, dynamic skin tone, and body structure,
    return highly personalized styled outfit recommendations and e-commerce links.
    """
    # 1. Retrieve personalization preferences
    color_pref = ""
    skin_tone_tip = None
    if skin_tone and skin_tone in SKIN_TONE_ADVICE:
        color_pref = SKIN_TONE_ADVICE[skin_tone]["color_pref"]
        skin_tone_tip = SKIN_TONE_ADVICE[skin_tone]["tip"]

    style_pref = ""
    body_structure_tip = None
    if body_structure and body_structure in BODY_STRUCTURE_ADVICE:
        style_pref = BODY_STRUCTURE_ADVICE[body_structure]["style_pref"]
        body_structure_tip = BODY_STRUCTURE_ADVICE[body_structure]["tip"]

    # 2. Main recommendations database
    vibe_data = {
        "Traditional Indian wear": {
            "vibe_overview": "A blend of rich cultural textiles with a modern silhouette.",
            "men_title": "Men's Modern Ethnic",
            "men_tips": ["Layer a Nehru jacket over a textured Kurta", "Pair with minimal leather sandals", "Opt for neutral or earthy tones"],
            "men_items": [
                {"name": "Nehru Jackets", "base": "nehru jacket"},
                {"name": "Textured Kurtas", "base": "textured kurta"},
                {"name": "Leather Sandals", "base": "leather sandals"}
            ],
            "women_title": "Women's Contemporary Ethnic",
            "women_tips": ["Add oxidized silver jewelry for depth", "Pair an A-Line Kurti with palazzos", "Complete the look with embellished juttis"],
            "women_items": [
                {"name": "A-Line Kurtis", "base": "a line kurti"},
                {"name": "Handblock Palazzos", "base": "palazzos"},
                {"name": "Embellished Juttis", "base": "juttis"},
                {"name": "Oxidized Silver Jewelry", "base": "oxidized silver jewelry"}
            ]
        },
        "Gen-Z Streetwear vibe": {
            "vibe_overview": "Oversized, bold graphics, and chunky aesthetics defining the new era.",
            "men_title": "Men's Street & Skate",
            "men_tips": ["Layer an oversized graphic tee over a long-sleeve", "Pair with baggy cargo pants", "Finish with a 5-panel cap and chunky sneakers"],
            "men_items": [
                {"name": "Oversized Graphic Tees", "base": "oversized graphic tshirt"},
                {"name": "Baggy Cargo Pants", "base": "baggy cargo pants"},
                {"name": "Chunky Sneakers", "base": "chunky sneakers"}
            ],
            "women_title": "Women's Y2K Street Chic",
            "women_tips": ["Pair a baby tee with high-waisted parachute pants", "Accessorize with a mini shoulder bag", "Opt for platform sneakers or combat boots"],
            "women_items": [
                {"name": "Baby Tees", "base": "baby tee"},
                {"name": "Parachute Pants", "base": "parachute pants"},
                {"name": "Platform Sneakers", "base": "platform sneakers"},
                {"name": "Mini Shoulder Bags", "base": "mini shoulder bag"}
            ]
        },
        "Formal Business attire": {
            "vibe_overview": "Sharp lines, tailored fits, and neutral tones for a commanding presence.",
            "men_title": "Men's Power Dressing",
            "men_tips": ["Invest in a dark navy or charcoal blazer", "Wear a contrasting silk pocket square", "Ensure oxfords or derbies are polished"],
            "men_items": [
                {"name": "Navy Blazers", "base": "navy blazer"},
                {"name": "Formal Oxford Shoes", "base": "formal oxford shoes"},
                {"name": "Silk Pocket Squares", "base": "silk pocket square"}
            ],
            "women_title": "Women's Power Dressing",
            "women_tips": ["Style a structured blazer with tailored trousers", "Pair with minimal geometric gold jewelry", "Finish with a sleek pair of pointed heels"],
            "women_items": [
                {"name": "Tailored Blazers", "base": "tailored blazer"},
                {"name": "Tailored Trousers", "base": "tailored trousers"},
                {"name": "Pointed Heels", "base": "pointed heels"},
                {"name": "Minimal Gold Jewelry", "base": "minimal gold jewelry"}
            ]
        },
        "Athleisure sporty look": {
            "vibe_overview": "Breathable fabrics and seamless designs that transition from gym to street.",
            "men_title": "Men's Active & Casual",
            "men_tips": ["Layer an oversized hoodie", "Style with high-performance running shoes", "Use a sleek cross-body bag for keys and phone"],
            "men_items": [
                {"name": "Oversized Hoodies", "base": "oversized hoodie"},
                {"name": "Running Shoes", "base": "running shoes"},
                {"name": "Sports Cross-Body Bags", "base": "crossbody bag"}
            ],
            "women_title": "Women's Active & Casual",
            "women_tips": ["Pair high-waisted seamless leggings with a crop top", "Throw over an oversized zip-up jacket", "Accessorize with a minimal baseball cap"],
            "women_items": [
                {"name": "Seamless Leggings", "base": "seamless leggings"},
                {"name": "Active Crop Tops", "base": "crop top"},
                {"name": "Zip-up Jackets", "base": "zip up jacket"},
                {"name": "Sports Baseball Caps", "base": "baseball cap"}
            ]
        }
    }

    # Fallback to default (Y2K Vintage fashion) if vibe is unknown
    data = vibe_data.get(vibe_label, {
        "vibe_overview": "Clean, effortless, and versatile everyday style.",
        "men_title": "Men's Casual Minimalist",
        "men_tips": ["Stick to a 3-color palette", "Layer with a denim or lightweight bomber jacket", "Pair with clean white court sneakers"],
        "men_items": [
            {"name": "Classic Denim Jackets", "base": "denim jacket"},
            {"name": "Bomber Jackets", "base": "bomber jacket"},
            {"name": "White Court Sneakers", "base": "white court sneakers"}
        ],
        "women_title": "Women's Casual Minimalist",
        "women_tips": ["Stick to a 3-color palette", "Style a classic white tee with straight-leg jeans", "Accessorize with a delicate pendant necklace"],
        "women_items": [
            {"name": "Classic White Tees", "base": "classic white tee"},
            {"name": "Straight Leg Jeans", "base": "straight leg jeans"},
            {"name": "Delicate Pendant Necklaces", "base": "pendant necklace"}
        ]
    })

    # 3. Assemble and return highly customized payload
    response = {
        "vibe_overview": data["vibe_overview"],
        "men": {
            "style_title": data["men_title"],
            "style_tips": list(data["men_tips"]),
            "buy_links": []
        },
        "women": {
            "style_title": data["women_title"],
            "style_tips": list(data["women_tips"]),
            "buy_links": []
        }
    }

    # Inject skin tone and body structure tips if present
    for gender_key in ["men", "women"]:
        if skin_tone_tip:
            response[gender_key]["style_tips"].append(skin_tone_tip)
        if body_structure_tip:
            response[gender_key]["style_tips"].append(body_structure_tip)

    # Generate customized buy links using dynamic coloring & styling preferences
    for item in data["men_items"]:
        # Myntra
        myntra_url = make_myntra_link("men", item["base"], color_pref, style_pref)
        response["men"]["buy_links"].append({"name": f"Myntra: {item['name']}", "url": myntra_url})
        # Ajio
        ajio_url = make_ajio_link("men", item["base"], color_pref, style_pref)
        response["men"]["buy_links"].append({"name": f"Ajio: {item['name']}", "url": ajio_url})

    for item in data["women_items"]:
        # Myntra
        myntra_url = make_myntra_link("women", item["base"], color_pref, style_pref)
        response["women"]["buy_links"].append({"name": f"Myntra: {item['name']}", "url": myntra_url})
        # Ajio
        ajio_url = make_ajio_link("women", item["base"], color_pref, style_pref)
        response["women"]["buy_links"].append({"name": f"Ajio: {item['name']}", "url": ajio_url})

    return response
