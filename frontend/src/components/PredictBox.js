import axios from "axios";
import { useState } from "react";

function PredictBox() {
  const [review, setReview] = useState("");
  const [result, setResult] = useState("");

  const handlePredict = async () => {
    const res = await axios.post("http://127.0.0.1:5000/predict", {
      review: review
    });
    setResult(res.data.prediction);
  };

  return (
    <div style={{
      marginTop: "20px",
      background: "rgba(255,255,255,0.6)",
      padding: "20px",
      borderRadius: "20px",
      display: "inline-block"
    }}>
      <input
        placeholder="Enter review 💖"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />
      <br /><br />

      <button onClick={handlePredict}>
        Predict 💅
      </button>

      <h3>{result}</h3>
    </div>
  );
}

export default PredictBox;