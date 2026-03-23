import os
import json
from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


# -------------------------
# Rule-based pre decision
# -------------------------
def pre_decision_rules(product, prices):

    category = product.get("category", "").lower()

    # If price data exists, let LLM decide
    if prices:
        return None

    if category in ["printer", "camera", "tv", "ac"]:
        return {
            "recommended_site": "Croma",
            "reason": [
                "Authorized sellers",
                "Better warranty handling",
                "Installation and service support"
            ],
            "confidence": "Medium"
        }

    if category in ["mobile", "earphones", "charger", "headphones"]:
        return {
            "recommended_site": "Flipkart",
            "reason": [
                "Competitive pricing",
                "Strong electronics catalog",
                "Frequent bank offers"
            ],
            "confidence": "Medium"
        }

    return None


# -------------------------
# Main recommendation logic
# -------------------------
def recommend_best_site(product: dict, prices: list):

    # ✅ STEP 1: Apply rule-based decision FIRST
    rule_based = pre_decision_rules(product, prices)
    if rule_based:
        return rule_based

    # ✅ STEP 2: LLM-based reasoning
    prompt = f"""
You are an intelligent shopping assistant for Indian users.

Product Details:
{product}

Available Price Data:
{prices}

Decide the best website to buy this product in India.

Respond ONLY in valid JSON.
No explanation.
No markdown.

Format:
{{
  "recommended_site": "",
  "reason": ["", "", ""],
  "confidence": ""
}}
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    content = response.choices[0].message.content.strip()

    try:
        start = content.index("{")
        end = content.rindex("}") + 1
        return json.loads(content[start:end])
    except:
        # ✅ STEP 3: SMART fallback (NOT Amazon-only)
        return {
            "recommended_site": "Flipkart",
            "reason": [
                "Balanced pricing",
                "Good electronics availability",
                "Reliable delivery network"
            ],
            "confidence": "Low"
        }