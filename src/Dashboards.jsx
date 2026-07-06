import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { IoPersonAdd } from "react-icons/io5";
import { MdAutorenew } from "react-icons/md";
import pf from "./assets/profile.png";
import "./Dashboards.css";

export default function Dashboards() {
  const [state, setState] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);

  const [modalData, setModalData] = useState({
    duration: "",
    joiningDate: "",
    expireDate: "",
  });

  const navigate = useNavigate();

  // Load data
  const loadData = () => {
    try {
      const builder =
        JSON.parse(localStorage.getItem("newRegister")) || [];

      setState(builder);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setModalData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open Confirmation
  const handleRenewClick = (member) => {
    setSelectedMember(member);
    setConfirm(true);
  };

  // Confirmation Success
  const handleConfirm = () => {
    setConfirm(false);
    setModal(true);
  };

  // Close Modal
  const closeModal = () => {
    setModal(false);

    setModalData({
      duration: "",
      joiningDate: "",
      expireDate: "",
    });
  };

  return (
    <>
      <div className="main-content">

        <div className="topbox">

          <div className="container">

            <button
              className="btn btn1"
              onClick={() => navigate("/runningpage/reg")}
            >
              <IoPersonAdd />
              &nbsp;New Register
            </button>

            <div className="row">

              <button
                className="btn btn2"
                onClick={() => alert("Coming Soon")}
              >
                Accounts are going to expire within 3 days
              </button>

              <button
                className="btn btn3"
                onClick={() => alert("Coming Soon")}
              >
                Accounts Expired
              </button>

            </div>

          </div>

        </div>

        <div className="bot">

          <h3 style={{ fontFamily: "sans-serif" }}>
            Accounts Expired
          </h3>

          {loading ? (
            <h2>Loading...</h2>
          ) : (
            <table className="tbl" border="1">

              <thead>

                <tr>
                  <th>S.No</th>
                  <th>Profile</th>
                  <th>Name</th>
                  <th>Phone no</th>
                  <th>Joining Date</th>
                  <th>Expired</th>
                  <th>Renewal</th>
                </tr>

              </thead>

              <tbody>

                {state.length > 0 ? (

                  state.map((entry, index) => (

                    <tr key={entry.phone || index}>

                      <td>{index + 1}</td>

                      <td>
                        {entry.profile ? (
                          <img
                            className="imo"
                            src={entry.profile}
                            alt="Profile"
                          />
                        ) : (
                          <img
                            className="rp2"
                            src={pf}
                            alt="Default Profile"
                          />
                        )}
                      </td>

                      <td>{entry.name}</td>

                      <td>{entry.phone}</td>

                      <td>{entry.joiningdate}</td>

                      <td>{entry.expired}</td>

                      <td
                        onClick={() => handleRenewClick(entry)}
                        style={{ cursor: "pointer" }}
                      >
                        <MdAutorenew className="rp2" />
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td colSpan="7">
                      No Records Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>
          )}

        </div>

      </div>

      <Outlet />

      {/* Renewal Modal */}

      {modal && (

        <div className="modal">

          <div className="modal1">

            <label className="rr1">
              Duration
            </label>

            <select
              name="duration"
              value={modalData.duration}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="3">3 Months</option>
              <option value="6">6 Months</option>
              <option value="10">10 Months</option>
              <option value="12">12 Months</option>
            </select>

            <label className="rr1">
              Joining date
            </label>

            <input
              type="date"
              name="joiningDate"
              value={modalData.joiningDate}
              onChange={handleChange}
            />

            <label className="rr1">
              Expire date
            </label>

            <input
              type="date"
              name="expireDate"
              value={modalData.expireDate}
              onChange={handleChange}
            />

            <button
              type="button"
              className="jp"
              onClick={closeModal}
            >
              Okay
            </button>

          </div>

        </div>

      )}

      {/* Confirmation */}

      {confirm && (

        <div className="del">

          <div className="su">

            <h2>
              Are you sure you want to Renewal?
            </h2>

            <div className="b1">

              <button
                className="gst12"
                type="button"
                onClick={handleConfirm}
              >
                Sure
              </button>

              <button
                className="gst12"
                type="button"
                onClick={() => setConfirm(false)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}