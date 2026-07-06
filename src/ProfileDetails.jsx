import React, { useState, useEffect } from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";
import "./Runningpage.css";
import profile from "./assets/profile.png";

export default function ProfileDetails() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("newRegister")) || [];

    if (data.length > 0) {

      setUser(data[0]);

    }

  }, []);

  if (!user) {

    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No Profile Found
      </h2>
    );

  }

  return (

    <div className="container">

      <div className="card-list">

        <div className="card">

          <div className="card-header">

            <div className="pk">

              <p
                style={{
                  fontFamily: "sans-serif",
                  cursor: "pointer",
                }}
              >
                View profile
              </p>

              <p
                onClick={() => navigate(-1)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  cursor: "pointer",
                  fontFamily: "sans-serif",
                }}
              >
                <KeyboardBackspaceIcon />
                Back
              </p>

            </div>

            <img
              src={user.profile || profile}
              alt="profile"
              className="avatar"
            />

            <h2>{user.name}</h2>

          </div>

          <div className="top">

            <p>
              <b>Age</b>
              <br />
              <br />
              {user.age}
            </p>

            <p>
              <b>Gender</b>
              <br />
              <br />
              {user.gender}
            </p>

            <p>
              <b>Phone</b>
              <br />
              <br />
              {user.contactNumber}
            </p>

            <p>
              <b>City</b>
              <br />
              <br />
              {user.city}
            </p>

          </div>

          <div className="card-footer">

            <div className="info-box">
              <p>Duration</p>
              <span>{user.MemberShipDuration}</span>
            </div>

            <div className="info-box">
              <p>Joining Date</p>
              <span>{user.date}</span>
            </div>

            <div className="info-box">
              <p>Expired</p>
              <span>--</span>
            </div>

            <div className="info-box">
              <p>Expired Date</p>
              <span>--</span>
            </div>

          </div>

          <div className="actions">

            <button
              className="save-btn"
              onClick={() => alert("Saved Successfully")}
            >
              Save
            </button>

            <button
              className="edit-btn"
              onClick={() => alert("Edit Feature will be added in Backend")}
            >
              Edit
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}