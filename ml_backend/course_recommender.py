import json
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class CourseRecommender:
    def __init__(self, data_path="course_data.json"):
        with open(data_path) as f:
            self.course_data = json.load(f)

        self.courses = list(self.course_data.keys())
        self.texts = [
            " ".join(skills) for skills in self.course_data.values()
        ]

        self.vectorizer = TfidfVectorizer()
        self.vectors = self.vectorizer.fit_transform(self.texts)

    def recommend(self, user_skills, top_n=3):
        user_text = " ".join(user_skills)
        user_vector = self.vectorizer.transform([user_text])

        scores = cosine_similarity(user_vector, self.vectors)[0]

        ranked = sorted(
            zip(self.courses, scores),
            key=lambda x: x[1],
            reverse=True
        )

        return ranked[:top_n]
