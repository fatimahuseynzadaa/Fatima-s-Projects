import { useState } from "react";
import "./App.css";

function App() {
  const users = [
    { username: "Fatima", password: "fatima2005" },
    { username: "Aynur", password: "aynur2005" },
    { username: "Sevinc", password: "sevinc2005" },
    { username: "Sevil", password: "sevil2005" },
    { username: "Murad", password: "murad2005" },
    { username: "Xedice", password: "xedice2005" },
    { username: "Zehra", password: "zehra2005" },
    { username: "Sabir", password: "sabir2005" },
    { username: "Malik", password: "malik2005" },
    { username: "Nadir", password: "nadir2005" },
  ];

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  // Sign In state
  const [signUsername, setSignUsername] = useState("");
  const [signPassword, setSignPassword] = useState("");
  const [signConfirm, setSignConfirm] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password,
    );

    if (user) {
      alert("Login olundu ✅");
      setShowPanel(false);
    } else {
      setShowPanel(true);
    }
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    if (signPassword === signConfirm) {
      alert("Qeydiyyatdan keçdiniz ✅");
      setSignUsername("");
      setSignPassword("");
      setSignConfirm("");
    } else {
      alert("Parol və Confirm Password uyğun deyil ❌");
    }
  };

  return (
    <div className="login">
      <div className="img">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1sIh1FC_SqorpOjs0LlQzx3lEgGg1f8twbQ&s"
          alt=""
        />
      </div>

      <div className="login1">
        <div className="login2">
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <div className="text">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="password-input"
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            <div className="checkbox">
              <div className="checkbox1">
                <input type="checkbox" />
                <label>Remember me</label>
              </div>
              <p>Forgot password</p>
            </div>

            <button type="submit">Login</button>

            <div className="duo">
              <p>Don't have an account?</p>
              <a href="#">Register</a>
            </div>
          </form>
        </div>
      </div>

      <div className={`side-panel ${showPanel ? "active" : ""}`}>
        <h3>Sign In</h3>
        <form onSubmit={handleSignIn}>
          <input
            type="text"
            placeholder="Username"
            value={signUsername}
            onChange={(e) => setSignUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={signPassword}
            onChange={(e) => setSignPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={signConfirm}
            onChange={(e) => setSignConfirm(e.target.value)}
          />
          <br />
          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default App;
