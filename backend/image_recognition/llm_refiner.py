import os
import json
from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def refine_product_name(caption: str):

    prompt = f"""
Extract structured product information from this text:

"{caption}"

Return ONLY valid JSON.
No markdown.
No explanation.

Format:
{{
  "product_name": "",
  "category": "",
  "brand": ""
}}
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )

    content = response.choices[0].message.content.strip()

    try:
        start = content.index("{")
        end = content.rindex("}") + 1
        return json.loads(content[start:end])
    except:
        return {
            "product_name": caption,
            "category": "Printer" if "printer" in caption.lower() else "Unknown",
            "brand": "Canon" if "canon" in caption.lower() else "Unknown"
        }