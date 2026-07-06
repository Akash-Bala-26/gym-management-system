import React, { useState } from 'react';
import './Secondpage.css';
import { useNavigate } from 'react-router-dom';
import CircleRoundedIcon from '@mui/icons-material/CircleRounded';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

export default function Secondpage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginstep = () => {

    // Email empty
    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    // Email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Password empty
    if (!password.trim()) {
      alert("Please enter your password.");
      return;
    }

    // Password length
    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    // Success
    navigate("/runningpage");
  };

  return (
    <div>
      <div className="rendu">

        <div className="box">

          <div className="child">
            <CircleRoundedIcon style={{ fontSize: "40px" }} />
            <b style={{ fontSize: "30px", color: "#454545" }}>|</b>
            <p className="rrr">
              Beast Forces <br />
              <b>Gym</b>
            </p>
          </div>

          <h4 className="dai">Login</h4>

          <div className="inputbox">
            <EmailIcon className="icon" />
            <input
              required
              type="email"
              className="dm"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="inputbox">
            <LockIcon className="icon" />
            <input
              required
              type="password"
              className="dm"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <p
            className="fp"
            style={{ cursor: "pointer" }}
          >
            forget password?
          </p>

          <br />

          <button className="log" onClick={loginstep}>
            Login
          </button>

          <br />
          <br />

        </div>

      </div>
    </div>
  );
}