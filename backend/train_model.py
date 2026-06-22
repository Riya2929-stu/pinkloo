import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle

data = {
    "review": [
        "very clean and hygienic",
        "dirty and smelly",
        "average cleanliness",
        "very neat and clean",
        "bad smell and dirty",
        "okay but not very clean"
    ],
    "label": ["Clean", "Dirty", "Average", "Clean", "Dirty", "Average"]
}

df = pd.DataFrame(data)

vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df["review"])
y = df["label"]

model = MultinomialNB()
model.fit(X, y)

with open("model.pkl", "wb") as f:
    pickle.dump((model, vectorizer), f)

print("Model trained successfully 💖")