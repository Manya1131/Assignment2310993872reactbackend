import React from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";

function App() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>🎓 Code Academy Gatekeeper</h1>

      <div style={styles.card}>
        <Signup />
      </div>

      <div style={styles.card}>
        <Login />
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // ✅ Centers horizontally
    width: "100%",
    maxWidth: "400px", // limits width nicely
    marginTop: "40px",
  },
  title: {
    fontSize: "2rem",
    color: "#222",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "100%",
    marginBottom: "20px",
    textAlign: "center",
  },
};

export default App;
