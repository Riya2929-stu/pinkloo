import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "framer-motion";
import PredictBox from "../components/PredictBox";

function Home() {

  const btnStyle = {
    padding: "8px 15px",
    borderRadius: "20px",
    border: "none",
    background: "#ff4fa3",
    color: "white",
    cursor: "pointer"
  };

  const mapRef = useRef(null);
  const [markers, setMarkers] = useState([]);
  const [allData, setAllData] = useState([]);

  // 🔥 SHOW MARKERS
  const showMarkers = (data) => {
    if (!mapRef.current) return;

    markers.forEach(m => m.remove());

    let newMarkers = [];

    data.forEach(place => {
      let color = "blue";

      const pred = place.prediction.toLowerCase();

      if (pred.includes("clean")) color = "green";
      else if (pred.includes("dirty")) color = "red";
      else color = "orange";

      const icon = L.icon({
        iconUrl: `https://maps.google.com/mapfiles/ms/icons/${color}-dot.png`,
        iconSize: [32, 32]
      });

      const marker = L.marker(place.coords, { icon })
        .addTo(mapRef.current)
        .bindPopup(`${place.name} - ${place.prediction}`);

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);
  };

  // 🔥 LOAD DATA + ML
  const loadMarkers = async () => {
    const washrooms = [
      { name: "Washroom 1", coords: [26.9124, 75.7873], review: "very clean and hygienic" },
      { name: "Washroom 2", coords: [26.9150, 75.7800], review: "dirty and smelly" },
      { name: "Washroom 3", coords: [26.9180, 75.7900], review: "average cleanliness" }
    ];

    let tempData = [];

    for (let place of washrooms) {
      try {
        const res = await fetch("http://127.0.0.1:5000/predict", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ review: place.review })
        });

        const data = await res.json();

        tempData.push({
          ...place,
          prediction: (data.prediction || "unknown").toString()
        });

      } catch (error) {
        console.log("Error:", error);
      }
    }

    setAllData(tempData);
    showMarkers(tempData);
  };

  // 🔥 FILTERS
  const filterClean = () => {
    const filtered = allData.filter(p =>
      p.prediction.toLowerCase().includes("clean")
    );
    showMarkers(filtered);
  };

  const filterNearby = () => {
    showMarkers(allData.slice(0, 2));
  };

  const filterSafe = () => {
    const filtered = allData.filter(p =>
      p.prediction.toLowerCase().includes("clean")
    );
    showMarkers(filtered);
  };

  // 🔥 MAP INIT WITH CURRENT LOCATION
  useEffect(() => {
    if (mapRef.current) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const map = L.map("map").setView([latitude, longitude], 13);
        mapRef.current = map;

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
        }).addTo(map);

        // 📍 Current location marker
        L.marker([latitude, longitude])
          .addTo(map)
          .bindPopup("You are here 📍")
          .openPopup();

        loadMarkers();
      },
      (error) => {
        console.log("Location error:", error);

        // fallback location
        const map = L.map("map").setView([26.9124, 75.7873], 13);
        mapRef.current = map;

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
        }).addTo(map);

        loadMarkers();
      }
    );
  }, []);

  return (
    <div>

      {/* 💖 HERO */}
      <section style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ffb6d9, #fff)"
      }}>
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: "60px", color: "#ff4fa3" }}
        >
          Welcome to PinkLoo 💖
        </motion.h1>

        <p>Find clean & safe washrooms 💗</p>

        <button
          onClick={() => window.scrollTo({ top: 800, behavior: "smooth" })}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "20px",
            border: "none",
            background: "#ff4fa3",
            color: "white",
            cursor: "pointer"
          }}
        >
          Get Started 💖
        </button>
      </section>

      {/* 🌟 FEATURES */}
      <section style={{
        padding: "100px",
        textAlign: "center",
        background: "#fff0f6"
      }}>
        <h2 style={{ color: "#ff4fa3" }}>Features 🌟</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}>
          <div className="card">📍 Nearby Washrooms</div>
          <div className="card">🤖 AI Cleanliness</div>
          <div className="card">🚺 Safety First</div>
        </div>

        {/* FILTER BUTTONS */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginTop: "20px"
        }}>
          <button style={btnStyle} onClick={filterClean}>💚 Clean</button>
          <button style={btnStyle} onClick={filterNearby}>📍 Nearby</button>
          <button style={btnStyle} onClick={filterSafe}>🚺 Safe</button>
        </div>
      </section>

      {/* 🤖 ML */}
      <section style={{
        padding: "80px",
        textAlign: "center",
        background: "#ffe6f0"
      }}>
        <h2 style={{ color: "#ff4fa3" }}>
          Check Washroom Cleanliness 🤖💖
        </h2>

        <PredictBox />
      </section>

      {/* 🗺️ MAP */}
      <section style={{ padding: "50px" }}>
        <div id="map" style={{ height: "400px" }}></div>
      </section>

    </div>
  );
}

export default Home;
