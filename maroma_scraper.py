import requests
from bs4 import BeautifulSoup
import json
import time

BASE = "https://www.maroma.com"
CATEGORY = "https://www.maroma.com/product-category/perfumes/"

page = requests.get(CATEGORY)
soup = BeautifulSoup(page.text, "html.parser")

products = []

items = soup.select("li.product")

for item in items:

    name = item.select_one("h2").text.strip()
    url = item.select_one("a")["href"]
    image = item.select_one("img")["src"]

    print("Scraping:", name)

    product_page = requests.get(url)
    product_soup = BeautifulSoup(product_page.text, "html.parser")

    desc = ""
    description = product_soup.select_one(".woocommerce-product-details__short-description")

    if description:
        desc = description.text.strip()

    products.append({
        "name": name,
        "url": url,
        "image": image,
        "description": desc
    })

    time.sleep(1)

with open("maroma_perfumes.json","w") as f:
    json.dump(products, f, indent=2)

print("Done. Data saved to maroma_perfumes.json")
