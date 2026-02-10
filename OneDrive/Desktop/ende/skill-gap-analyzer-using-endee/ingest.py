from endee import Endee
from sentence_transformers import SentenceTransformer

client = Endee()
index = client.get_index("skills")

model = SentenceTransformer("all-MiniLM-L6-v2")

students = [
    ("s1", "Python, SQL, Data Structures, REST APIs, basic Machine Learning"),
    ("s2", "Java, Spring Boot, Microservices, Docker, AWS basics"),
    ("s3", "NLP, embeddings, vector databases, RAG systems, LLMs")
]

vectors = []
for sid, text in students:
    vectors.append({
        "id": sid,
        "vector": model.encode(text).tolist(),
        "meta": {"skills": text}
    })

index.upsert(vectors)
print("✅ Student skills ingested into Endee")
