def get_recommendation(crop, n, p, k, ph, humidity, area, area_unit, lang="en"):
    from ml_logic import crop_standards
    
    target = crop_standards.get(crop)
    if not target:
        return None


    gap_n = max(0, target['N'] - n)
    gap_p = max(0, target['P'] - p)
    gap_k = max(0, target['K'] - k)
    
    units = float(area) 
    

    urea_qty = (gap_n / 0.46) * units
    dap_qty = (gap_p / 0.46) * units
    mop_qty = (gap_k / 0.60) * units
    
    fertilizers = [
        {"name": "Urea", "amount": round(urea_qty/1000, 2), "unit": "kg"},
        {"name": "DAP", "amount": round(dap_qty/1000, 2), "unit": "kg"},
        {"name": "MOP", "amount": round(mop_qty/1000, 2), "unit": "kg"}
    ]

    # Translation Dictionary
    text_map = {
        "en": {
            "def_n": "Nitrogen Deficient",
            "def_p": "Phosphorus Deficient",
            "def_k": "Potassium Deficient",
            "healthy": "Soil is Healthy",
            "weather_ok": "Weather conditions are optimal.",
            "weather_humid": "High humidity detected! Reduce irrigation and watch for fungal infections (Rotting).",
            "calc_for": f"Calculated for {area} {area_unit} of {crop}.",
            "alkaline": "High Soil Alkalinity",
            "acidic": "High Soil Acidity",
            "lime": "Lime (Limestone)",
            "gypsum": "Gypsum"
        },
        "kn": {
            "def_n": "ಸಾರಜನಕದ ಕೊರತೆ (Nitrogen Deficient)",
            "def_p": "ರಂಜಕದ ಕೊರತೆ (Phosphorus Deficient)",
            "def_k": "ಪೊಟ್ಯಾಸಿಯಮ್ ಕೊರತೆ (Potassium Deficient)",
            "healthy": "ಮಣ್ಣು ಆರೋಗ್ಯಕರವಾಗಿದೆ (Healthy)",
            "weather_ok": "ವಾತಾವರಣವು ಉತ್ತಮವಾಗಿದೆ.",
            "weather_humid": "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಕಂಡುಬಂದಿದೆ! ನೀರಾವರಿ ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಶಿಲೀಂಧ್ರ ಸೋಂಕಿನ ಬಗ್ಗೆ ಜಾಗ್ರತೆ ವಹಿಸಿ.",
            "calc_for": f"{area} {area_unit} {crop} ಬೆಳೆಗೆ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ.",
            "alkaline": "ಹೆಚ್ಚಿನ ಮಣ್ಣಿನ ಕ್ಷಾರೀಯತೆ",
            "acidic": "ಹೆಚ್ಚಿನ ಮಣ್ಣಿನ ಆಮ್ಲೀಯತೆ",
            "lime": "ಸುಣ್ಣ (Lime)",
            "gypsum": "ಜಿಪ್ಸಮ್ (Gypsum)"
        }
    }
    t = text_map.get(lang, text_map["en"])


    amendments = []
    if ph < 5.5:
        lime_qty = 200 * units 
        amendments.append({"name": t["lime"], "amount": lime_qty, "unit": "kg", "reason": t["acidic"]})
    elif ph > 8.5:
        gypsum_qty = 150 * units
        amendments.append({"name": t["gypsum"], "amount": gypsum_qty, "unit": "kg", "reason": t["alkaline"]})


    weather_tip = t["weather_ok"]
    if humidity > 85:
        weather_tip = t["weather_humid"]

    diagnosis = t["healthy"]
    if gap_n > gap_p and gap_n > gap_k:
        diagnosis = t["def_n"]
    elif gap_p > gap_n and gap_p > gap_k:
        diagnosis = t["def_p"]
    elif gap_k > gap_n and gap_k > gap_p:
        diagnosis = t["def_k"]

    return {
        "fertilizers": fertilizers,
        "amendments": amendments,
        "weather_tip": weather_tip,
        "detected_deficiency": diagnosis,
        "summary": t["calc_for"]
    }