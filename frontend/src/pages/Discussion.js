import React, { useState } from "react";
import { motion } from "framer-motion";

function Discussion() {

  const [posts, setPosts] = useState([]);
  const [input, setInput] = useState("");

  const addPost = () => {
    if (!input) return;

    setPosts([
      { text: input, likes: 0 },
      ...posts
    ]);
    setInput("");
  };

  const likePost = (index) => {
    const updated = [...posts];
    updated[index].likes += 1;
    setPosts(updated);
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px",
      background: "linear-gradient(135deg, #ffb6d9, #fff)"
    }}>

      {/* 💖 TITLE */}
      <h1 style={{
        textAlign: "center",
        color: "#ff4fa3"
      }}>
        PinkLoo Community 💬🎀
      </h1>

      {/* ✍️ POST BOX */}
      <div style={{
        maxWidth: "600px",
        margin: "20px auto",
        background: "rgba(255,255,255,0.5)",
        backdropFilter: "blur(10px)",
        padding: "20px",
        borderRadius: "20px"
      }}>
        <textarea
          placeholder="Share your washroom experience 💖"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <button onClick={addPost} style={btnStyle}>
          Post 💬
        </button>
      </div>

      {/* 🧵 POSTS */}
      <div style={{ maxWidth: "600px", margin: "auto" }}>
        {posts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "rgba(255,255,255,0.5)",
              backdropFilter: "blur(10px)",
              padding: "20px",
              borderRadius: "20px",
              marginBottom: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
          >
            {/* 👤 USER */}
            <div style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px"
            }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "#ff4fa3",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginRight: "10px"
              }}>
                👩
              </div>
              <strong>User</strong>
            </div>

            {/* 💬 TEXT */}
            <p>{post.text}</p>

            {/* ❤️ LIKE */}
            <button onClick={() => likePost(index)} style={btnStyle}>
              ❤️ {post.likes}
            </button>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

const btnStyle = {
  marginTop: "10px",
  padding: "8px 15px",
  borderRadius: "20px",
  border: "none",
  background: "#ff4fa3",
  color: "white",
  cursor: "pointer"
};

export default Discussion;