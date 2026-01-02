import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  // ⏱️ 5 sec baad login page
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={styles.outer}>
      <div style={styles.phone}>
        
        {/* LOGO / APP NAME */}
        <h1 style={styles.title}>JUMSF</h1>

        {/* TAGLINE */}
        <p style={styles.subtitle}>
          Smart Loan & Financial Services
        </p>

        {/* LOADING */}
        <div style={styles.loader}></div>

        <p style={styles.loadingText}>Loading...</p>
      </div>
    </div>
  );
};

export default Home;

/* ---------------- STYLES ---------------- */

const styles = {
  outer: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },

  phone: {
    width: "360px",
    height: "640px",
    backgroundColor: "#3d423dff",
    borderRadius: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  },

  title: {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "16px",
    marginBottom: "40px",
    textAlign: "center",
    padding: "0 20px",
  },

  loader: {
    width: "40px",
    height: "40px",
    border: "4px solid #ffffff40",
    borderTop: "4px solid #fff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },

  loadingText: {
    marginTop: "15px",
    fontSize: "14px",
    opacity: 0.8,
  },
};
