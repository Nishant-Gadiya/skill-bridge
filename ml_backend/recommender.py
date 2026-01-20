import json
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class CareerRecommender:
    def __init__(self, data_path="career_data.json"):
        with open(data_path) as f:
            self.career_data = json.load(f)

        self.careers = list(self.career_data.keys())
        self.skill_texts = [
            " ".join(skills) for skills in self.career_data.values()
        ]

        self.vectorizer = TfidfVectorizer()
        self.career_vectors = self.vectorizer.fit_transform(self.skill_texts)

    def recommend(self, user_skills, top_n=3):
        user_text = " ".join(user_skills)
        user_vector = self.vectorizer.transform([user_text])

        similarities = cosine_similarity(user_vector, self.career_vectors)[0]

        ranked = sorted(
            zip(self.careers, similarities),
            key=lambda x: x[1],
            reverse=True
        )

        return ranked[:top_n]
