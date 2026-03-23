import os
from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def product_chat(product, prices, recommendation, user_question):

    prompt = f"""
You are an expert shopping assistant.

Product details:
{product}

Price data:
{prices}

Current recommendation:
{recommendation}

User question:
"{user_question}"

Answer clearly, honestly, and practically.
Avoid marketing language.
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.4
    )

    return response.choices[0].message.content.strip()