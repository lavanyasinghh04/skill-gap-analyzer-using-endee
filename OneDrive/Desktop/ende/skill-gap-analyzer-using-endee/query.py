from endee import Endee
from sentence_transformers import SentenceTransformer

client = Endee()
index = client.get_index("skills")

model = SentenceTransformer("all-MiniLM-L6-v2")

job = input("Enter job role / required skills: ")
query_vector = model.encode(job).tolist()

results = index.query(vector=query_vector, top_k=3)

print("\n🔍 Skill Match Results:\n")

for r in results:
    print(f"Similarity Score: {round(r['similarity'], 3)}")
    print("Skills:", r["meta"]["skills"])
    print()
