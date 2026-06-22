from flask import Flask, request, jsonify
from flask_cors import CORS   # ✅ IMPORT yahan

import pickle

app = Flask(__name__)
CORS(app)   # ✅ YAHAN (immediately after app)

# model load
with open("model.pkl", "rb") as f:
    model, vectorizer = pickle.load(f)

@app.route("/")
def home():
    return "PinkLoo Backend Running 💖"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    review = data.get("review")

    review_vec = vectorizer.transform([review])
    prediction = model.predict(review_vec)[0]

    return jsonify({"prediction": prediction})

if __name__ == "__main__":
    app.run(debug=True)