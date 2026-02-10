# Skill Gap Analyzer using Endee Vector Database

## Overview
This project implements a semantic skill gap analysis system using the **Endee Vector Database** as the core vector search engine.

Instead of relying on keyword-based matching, the system compares job role requirements with student skill profiles using dense vector embeddings and similarity search. The output is a ranked list of skill profiles based on semantic alignment with the given role.

This project demonstrates a practical AI/ML use case aligned with placement and recruitment workflows.

---

## Problem Statement
Traditional skill matching systems rely on exact keyword overlap, which fails to capture semantic relationships between skills and job requirements.

For example:
- “Backend developer with Java and Docker”
- “Java, Spring Boot, Microservices, Docker, AWS”

Keyword systems treat this as partial overlap, while semantically they are highly aligned.

This project solves that gap using vector similarity search.

---

## Key Features
- Semantic comparison between job roles and skill profiles
- Dense vector search using Endee (HNSW-based ANN)
- Similarity-based ranking instead of binary matching
- Metadata-aware vector storage
- Python SDK integration with Endee
- Placement-oriented, real-world use case

---

## Architecture
Job Role Query
↓
Text Embedding (Sentence Transformers – MiniLM)
↓
Endee Dense Vector Index (Cosine Similarity)
↓
Top-K Similarity Results
↓
Ranked Skill Match Analysis


Endee acts as the **core retrieval engine**. Without Endee, the system does not function.

---

## Tech Stack
- **Endee Vector Database**
- **Endee Python SDK**
- Sentence Transformers (`all-MiniLM-L6-v2`)
- Docker
- Python 3.12

---

## How It Works
1. Student skill profiles are converted into dense vector embeddings using a Sentence Transformer model.
2. These embeddings are stored in an Endee dense index with associated metadata.
3. Job role queries are embedded using the same model.
4. Endee performs fast Approximate Nearest Neighbor (ANN) search using cosine similarity.
5. Results are ranked based on similarity scores, indicating alignment strength.

---

## Similarity-Based Ranking Logic
The system does not perform binary matching. Instead, it ranks student skill profiles based on semantic similarity scores returned by Endee.

Higher similarity scores indicate stronger alignment between job role requirements and a candidate’s skill set. This enables ranking-based decision support, allowing placement teams or students to prioritize profiles based on relevance rather than keyword overlap.

---

## Example Query
Backend developer with Java and Docker


### Sample Output
Similarity Score: 0.505
Java, Spring Boot, Microservices, Docker, AWS basics

Similarity Score: 0.104
Python, SQL, Data Structures, REST APIs, basic Machine Learning


---

## Screenshots

### Endee Index Dashboard
![Endee Dashboard](screenshots/endee-dashboard.png)

### Semantic Skill Matching Output
![Query Results](screenshots/query-results.png)

---

## Why Endee
Endee serves as the core vector database enabling:
- High-performance ANN search using HNSW indexing
- Configurable precision and distance metrics
- Metadata-aware vector storage
- Scalable and production-oriented vector retrieval

The project directly uses Endee’s Python SDK and follows official documentation practices.

---

## Status
Project completed and verified locally using:
- Endee Dashboard
- Endee Python SDK
- Docker-based deployment

---

## Future Extensions (Optional)
- Metadata-based filtering (e.g., domain-specific roles)
- Integration with placement dashboards
- Automated skill gap recommendations

---

## Conclusion
This project demonstrates how Endee can be effectively used as a vector database for semantic decision-support systems, enabling ranking-based analysis through dense vector similarity search.