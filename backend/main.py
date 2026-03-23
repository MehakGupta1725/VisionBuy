from fastapi import FastAPI, File, UploadFile
from PIL import Image
import io
from chat_engine.chat import product_chat
from pydantic import BaseModel
from review_engine.sentiment import analyze_review_sentiment
from fastapi.middleware.cors import CORSMiddleware
# BLIP captioning
from image_recognition.blip_caption import generate_caption

# LLM refinement
from image_recognition.llm_refiner import refine_product_name

from price_engine.price_fetcher import fetch_prices
from recommendation_engine.recommender import recommend_best_site

app = FastAPI(title="VisionBuy AI")




app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------- Chat Request Model -----------
class ChatRequest(BaseModel):
    product: dict
    prices: list
    recommendation: dict
    question: str


# ----------- Chat Endpoint -----------
@app.post("/chat")
async def chat_with_ai(req: ChatRequest):
    answer = product_chat(
        req.product,
        req.prices,
        req.recommendation,
        req.question
    )
    return {"answer": answer}

@app.post("/analyze-reviews")
async def analyze_reviews(product: dict):
    sentiment = analyze_review_sentiment(product)
    return sentiment

@app.post("/identify-product")
async def identify_product_api(file: UploadFile = File(...)):
    # Read image
    image_bytes = await file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    # Step 1: Generate image caption
    caption = generate_caption(image)

    # Step 2: Refine caption using LLM
    refined_product = refine_product_name(caption)

      # Extract product name from LLM JSON (basic parsing)
    if isinstance(refined_product, str):
        product_name = refined_product
    else:
        product_name = refined_product.get("product_name", caption)

    prices = fetch_prices(product_name)

    recommendation = recommend_best_site(refined_product, prices)


    return {
        "status": "success",
        "caption": caption,
        "refined_product": refined_product,
        "price_comparison": prices,
        "recommendation": recommendation

    }


