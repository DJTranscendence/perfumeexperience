
import requests
from bs4 import BeautifulSoup
import json
import time

BASE = "https://www.maroma.com"

# Added the specific Aromatherapy URL provided for targeted scraping
CATEGORIES = [
    "https://www.maroma.com/product-category/perfumes/",
    "https://www.maroma.com/product-category/roll-on-perfumes/",
    "https://www.maroma.com/product-category/eau-de-parfum/",
    "https://www.maroma.com/product-category/fragrance-oils/",
    "https://www.maroma.com/product-category/perfumes-2/aromatherapy/"
]

HEADERS = {
    "User-Agent": "Mozilla/5.0"
}

products = []
seen_urls = set()

def scrape_product_page(url):
    try:
        r = requests.get(url, headers=HEADERS)
        soup = BeautifulSoup(r.text, "html.parser")

        desc = ""
        d = soup.select_one(".woocommerce-product-details__short-description")
        if d:
            desc = d.text.strip()

        price = ""
        p = soup.select_one(".price")
        if p:
            price = p.text.strip()

        return desc, price

    except Exception as e:
        print("Error scraping product page:", e)
        return "", ""


for category in CATEGORIES:

    page_number = 1

    while True:

        # Handling pagination correctly
        url = f"{category}page/{page_number}/"
        print("Scanning:", url)

        try:
            r = requests.get(url, headers=HEADERS)
            if r.status_code != 200:
                break
                
            soup = BeautifulSoup(r.text, "html.parser")
            items = soup.select("li.product")

            if not items:
                break

            for item in items:

                name_tag = item.select_one("h2")
                link_tag = item.select_one("a")
                img_tag = item.select_one("img")

                if not name_tag or not link_tag:
                    continue

                name = name_tag.text.strip()
                link = link_tag["href"]

                if link in seen_urls:
                    continue

                seen_urls.add(link)

                image = ""
                if img_tag:
                    image = img_tag.get("src", "")

                print("Scraping:", name)

                description, price = scrape_product_page(link)

                # Ensure category is correctly assigned based on the source URL
                cat_name = "Perfume Oil & Roll On"
                if "aromatherapy" in category:
                    cat_name = "Aromatherapy"

                products.append({
                    "name": name,
                    "url": link,
                    "image": image,
                    "description": description,
                    "price": price,
                    "category": cat_name
                })

                time.sleep(1)

            page_number += 1
        except:
            break


with open("maroma_perfumes.json", "w") as f:
    json.dump(products, f, indent=2)

print("Total fragrances scraped:", len(products))
print("Saved to maroma_perfumes.json")
