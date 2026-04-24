import { useState } from "react";
import axios from "axios";

function Login({ setUser, setShowLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    console.log("Login clicked");

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log("FULL RESPONSE:", res.data);

      const userData = res.data.user;
      const token = res.data.token;

      // ✅ VALIDATION
      if (!userData || !userData._id || !token) {
        alert("Login failed: Invalid data");
        console.error("❌ Invalid response:", res.data);
        return;
      }

      // 🔥 🔥 🔥 MAIN FIX (THIS WAS MISSING)
      localStorage.setItem("token", token);

      console.log("✅ TOKEN SAVED:", token);
      console.log("✅ FINAL USER:", userData);

      // ✅ Set user in state
      setUser(userData);

    } catch (error) {
      console.error("Login error:", error.response?.data || error);
      alert("Login failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have an account?{" "}
        <button onClick={() => setShowLogin(false)}>Register</button>
      </p>
    </div>
  );
}

export default Login;