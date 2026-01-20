'''from flask import Flask, request, jsonify
from recommender import CareerRecommender

app = Flask(__name__)
model = CareerRecommender()


@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    user_skills = data.get("skills", [])

    if not user_skills:
        return jsonify({"error": "No skills provided"}), 400

    recommendations = model.recommend(user_skills)

    return jsonify({
        "recommendations": [
            {"career": c, "score": round(s, 2)}
            for c, s in recommendations
        ]
    })


if __name__ == "__main__":
    app.run(debug=True)
'''

'''from course_recommender import CourseRecommender
from flask import Flask, request, jsonify
from flask_cors import CORS
from recommender import CareerRecommender

course_model = CourseRecommender()
app = Flask(__name__)
CORS(app)  # ✅ REQUIRED
model = CareerRecommender()

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    user_skills = data.get("skills", [])

    if not user_skills:
        return jsonify({"error": "No skills provided"}), 400

    recommendations = model.recommend(user_skills)

    return jsonify({
        "recommendations": [
            {"career": c, "score": round(s, 2)}
            for c, s in recommendations
        ]
    })

if __name__ == "__main__":
    app.run(debug=True)



@app.route("/recommend-courses", methods=["POST"])
def recommend_courses():
    data = request.json
    skills = data.get("skills", [])

    if not skills:
        return jsonify({"error": "No skills provided"}), 400

    results = course_model.recommend(skills)

    return jsonify({
        "courses": [
            {"course": c, "score": round(s, 2)}
            for c, s in results
        ]
    })
'''

'''from flask import Flask, request, jsonify
from flask_cors import CORS

from recommender import CareerRecommender
from course_recommender import CourseRecommender

app = Flask(__name__)
CORS(app)

career_model = CareerRecommender()
course_model = CourseRecommender()


@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    skills = data.get("skills", [])

    if not skills:
        return jsonify({"error": "No skills provided"}), 400

    results = career_model.recommend(skills)

    return jsonify({
        "recommendations": [
            {"career": c, "score": round(s, 2)}
            for c, s in results
        ]
    })


@app.route("/recommend-courses", methods=["POST"])
def recommend_courses():
    data = request.json
    skills = data.get("skills", [])

    if not skills:
        return jsonify({"error": "No skills provided"}), 400

    results = course_model.recommend(skills)

    return jsonify({
        "courses": [
            {"course": c, "score": round(s, 2)}
            for c, s in results
        ]
    })


if __name__ == "__main__":
    app.run(debug=True)
'''

from flask import Flask, request, jsonify
from flask_cors import CORS

from recommender import CareerRecommender
from course_recommender import CourseRecommender

app = Flask(__name__)
CORS(app)  # allow browser requests

career_model = CareerRecommender()
course_model = CourseRecommender()


@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    skills = data.get("skills", [])

    if not skills:
        return jsonify({"error": "No skills provided"}), 400

    results = career_model.recommend(skills)

    return jsonify({
        "recommendations": [
            {"career": c, "score": round(s, 2)}
            for c, s in results
        ]
    })


@app.route("/recommend-courses", methods=["POST"])
def recommend_courses():
    data = request.json
    skills = data.get("skills", [])

    if not skills:
        return jsonify({"error": "No skills provided"}), 400

    results = course_model.recommend(skills)

    return jsonify({
        "courses": [
            {"course": c, "score": round(s, 2)}
            for c, s in results
        ]
    })


if __name__ == "__main__":
    # 🔴 IMPORTANT: port 5050 (NOT 5000)
    app.run(port=5050, debug=True)
