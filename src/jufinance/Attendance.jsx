import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import base_url from "./api/Config";
import { useNavigate } from "react-router-dom";

const Attendance = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [employeeId, setEmployeeId] = useState(null);
  const navigate = useNavigate();

  const token = Cookies.get("authToken");

  // 📌 Fetch employeeId from logged-in user
  const fetchEmployeeId = async () => {
    try {
      const res = await fetch(`${base_url}/api/customer/employeeId`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch employeeId");

      const data = await res.json();
      setEmployeeId(data.employeeId);
    } catch (err) {
      alert("Unable to fetch employee details");
    }
  };

  // 📍 Get Location
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setStatus("Fetching location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setStatus("Location fetched");
      },
      () => {
        alert("Please turn ON location permission");
        setStatus("Location permission denied");
      },
      { enableHighAccuracy: true }
    );
  };

  // 🔁 On page load
  useEffect(() => {
    if (token) {
      fetchEmployeeId();
      getLocation();
    }
  }, [token]);

  // ✅ Mark Attendance
  // ✅ Mark Attendance + Auto location & enable
const markAttendance = async () => {
  if (!location || !employeeId) {
    alert("Employee or location missing");
    return;
  }

  setLoading(true);

  try {
    // 1️⃣ Mark Attendance
    const res = await fetch(
      `https://lmsjava.jumsf.com/api/tracking/attendance/EMP${employeeId}?lat=${location.lat}&lon=${location.lng}`,
      { method: "POST" }
    );
    const data = await res.json();

    if (data.status === "PRESENT") {
      alert("✅ Attendance marked successfully");

      // 2️⃣ Send location to tracking/location
      await fetch("https://lmsjava.jumsf.com/api/tracking/location", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId: `EMP${employeeId}`,
          latitude: location.lat,
          longitude: location.lng,
        }),
      });

      // 3️⃣ Enable location automatically
      await fetch(`https://lmsjava.jumsf.com/api/tracking/location/enable/EMP${employeeId}`, {
        method: "POST",
      });

      // Navigate to next page after all API calls
      navigate("/CustomerList");

    } else if (data.status === "FAILED") {
      alert(`❌ ${data.message}`);
    } else {
      alert("❌ Unknown response from server");
    }

  } catch (err) {
    alert("Network error");
  } finally {
    setLoading(false);
  }
};



  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Attendance</h2>

        <p>Status: {status}</p>

        {location && (
          <>
            <p>Latitude: {location.lat}</p>
            <p>Longitude: {location.lng}</p>
          </>
        )}

        <button
          style={styles.button}
          onClick={markAttendance}
          disabled={loading}
        >
          {loading ? "Marking..." : "Mark Attendance"}
        </button>

        {!location && (
          <button style={styles.retry} onClick={getLocation}>
            Turn ON Location
          </button>
        )}
      </div>
    </div>
  );
};

export default Attendance;


/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9",
  },
  card: {
    width: "360px",
    padding: "25px",
    background: "#fff",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "#1e40af",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  retry: {
    marginTop: "10px",
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
