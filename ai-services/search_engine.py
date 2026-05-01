import os
import json

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# =========================================
# LOAD ALL LEGAL JSON FILES
# =========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_FOLDER = os.path.join(BASE_DIR, "data")

documents = []
texts = []

# Read all JSON files inside /data
for filename in os.listdir(DATA_FOLDER):

    if filename.endswith(".json"):

        filepath = os.path.join(DATA_FOLDER, filename)

        print(f"Loading {filename}")

        with open(filepath, "r", encoding="utf-8") as file:

            data = json.load(file)

            # Your JSON structure is DICTIONARY
            # Example:
            # {
            #   "Section 1": {
            #       "title": "...",
            #       "content": "..."
            #   }
            # }

            if isinstance(data, dict):

                for section_name, section_data in data.items():

                    if not isinstance(section_data, dict):
                        continue

                    title = str(
                        section_data.get("title", "")
                    ).strip()

                    content = str(
                        section_data.get("content", "")
                    ).strip()

                    full_text = f"{title} {content}".strip()

                    # Skip empty sections
                    if len(full_text) == 0:
                        continue

                    documents.append({
                        "law": filename.replace(".json", ""),
                        "section": section_name,
                        "title": title,
                        "content": content
                    })

                    texts.append(full_text)

# =========================================
# CHECK IF DATA EXISTS
# =========================================

print("Total documents loaded:", len(documents))

if len(texts) == 0:

    raise Exception(
        "No valid legal text found in JSON files."
    )

# =========================================
# TF-IDF VECTORIZATION
# =========================================

vectorizer = TfidfVectorizer(
    stop_words="english"
)

tfidf_matrix = vectorizer.fit_transform(texts)

# =========================================
# MAIN SEARCH FUNCTION
# =========================================

def search_legal_documents(query, top_k=3):

    # Convert query into vector
    query_vector = vectorizer.transform([query])

    # Calculate similarity
    similarities = cosine_similarity(
        query_vector,
        tfidf_matrix
    ).flatten()

    # Get top matching indices
    top_indices = similarities.argsort()[-top_k:][::-1]

    results = []

    # Format response
    for idx in top_indices:

        doc = documents[idx]

        formatted_result = f"""
LAW: {doc['law']}
SECTION: {doc['section']}

TITLE:
{doc['title']}

CONTENT:
{doc['content']}

-----------------------------------
"""

        results.append(formatted_result)

    # Return final combined response
    return "\n".join(results)