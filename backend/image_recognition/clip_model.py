import torch
from PIL import Image
from transformers import CLIPProcessor, CLIPModel

device = "cuda" if torch.cuda.is_available() else "cpu"

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32").to(device)
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")

PRODUCT_CANDIDATES = [
    "smartphone",
    "laptop",
    "tablet",
    "wireless earbuds",
    "wired earphones",
    "charger",
    "power bank",
    "mouse",
    "keyboard",
    "smartwatch",
    "gaming console",
    "monitor",
    "headphones"
]

def identify_product(image: Image.Image):
    inputs = processor(
        text=PRODUCT_CANDIDATES,
        images=image,
        return_tensors="pt",
        padding=True
    ).to(device)

    outputs = model(**inputs)
    probs = outputs.logits_per_image.softmax(dim=1)
    best_idx = probs.argmax().item()

    return {
        "product_name": PRODUCT_CANDIDATES[best_idx],
        "confidence": round(probs[0][best_idx].item(), 2)
    }