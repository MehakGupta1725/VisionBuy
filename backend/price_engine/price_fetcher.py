import random

def fetch_prices(product_name: str):
    if not product_name:
        return []

    base_price = random.randint(800, 30000)

    return [
        {
            "site": "Amazon",
            "price": base_price,
            "delivery": "2 days",
            "rating": 4.4
        },
        {
            "site": "Flipkart",
            "price": base_price - random.randint(100, 800),
            "delivery": "3 days",
            "rating": 4.3
        },
        {
            "site": "Croma",
            "price": base_price + random.randint(300, 1500),
            "delivery": "Store pickup",
            "rating": 4.2
        }
    ]