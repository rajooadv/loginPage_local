import React, { useState } from "react";

const App = () => {
  const [email, setEmail] = useState(""); 
  const [pass, setPass] = useState("");

  const start = async (e) => {
    e.preventDefault();
    console.log("Input:", email, pass);

    try {
      const response = await fetch("http://localhost:3000/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, pass }),
      });

      const data = await response.json();
      console.log("Server Response:", data);

      if (data.success) {
        alert("✅ Login Successful");
        window.open("http://youtube.com")

      } else {
        alert("❌ Invalid Email or Password");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("⚠️ Server Error");
    }
  };

  return (
    <div id="main">
      <form onSubmit={start}>
        <h1>Login</h1>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        <button type="submit">LOGIN</button>
      </form>
    </div>
  );
};

export default App;
