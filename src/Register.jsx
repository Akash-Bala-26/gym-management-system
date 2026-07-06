import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {

  const navigate = useNavigate();

  const [register, setRegister] = useState({
    name: "",
    age: "",
    gender: "",
    date: "",
    city: "",
    contactNumber: "",
    MemberShipDuration: "",
    trainer: "",
    paymentmode: "",
    expired: ""
  });

  const calculateExpiryDate = (joinDate, months) => {

    if (!joinDate || !months) return "";

    const date = new Date(joinDate);

    date.setMonth(date.getMonth() + parseInt(months));

    return date.toISOString().split("T")[0];
  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    let updatedRegister = {
      ...register,
      [name]: value
    };

    if (
      (name === "date" || name === "MemberShipDuration") &&
      updatedRegister.date &&
      updatedRegister.MemberShipDuration
    ) {

      updatedRegister.expired = calculateExpiryDate(
        updatedRegister.date,
        updatedRegister.MemberShipDuration
      );

    }

    setRegister(updatedRegister);

  };

  const handleSend = (e) => {

    e.preventDefault();

    if (register.contactNumber.length !== 10) {
      alert("Enter valid 10 digit phone number");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("newRegister")) || [];

    const duplicate = existing.find(
      (item) => item.contactNumber === register.contactNumber
    );

    if (duplicate) {
      alert("Phone number already exists");
      return;
    }

    const newMember = {
      id: Date.now(),
      ...register
    };

    existing.push(newMember);

    localStorage.setItem(
      "newRegister",
      JSON.stringify(existing)
    );

    alert("Member Registered Successfully");

    setRegister({
      name: "",
      age: "",
      gender: "",
      date: "",
      city: "",
      contactNumber: "",
      MemberShipDuration: "",
      trainer: "",
      paymentmode: "",
      expired: ""
    });

    navigate("/runningpage/view");

  };
    return (
    <>
      <div className="register-form">

        <h2>Registration Form</h2>

        <form onSubmit={handleSend}>

          <input
            type="text"
            name="name"
            value={register.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />

          <input
            type="number"
            name="age"
            value={register.age}
            onChange={handleChange}
            placeholder="Age"
            required
          />

          <select
            name="gender"
            value={register.gender}
            onChange={handleChange}
            required
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="date"
            name="date"
            value={register.date}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            value={register.city}
            onChange={handleChange}
            placeholder="City"
            required
          />

          <input
            type="tel"
            name="contactNumber"
            value={register.contactNumber}
            onChange={handleChange}
            placeholder="Contact Number"
            maxLength={10}
            required
          />

          <select
            name="MemberShipDuration"
            value={register.MemberShipDuration}
            onChange={handleChange}
            required
          >
            <option value="">Membership Duration</option>
            <option value="3">3 Months</option>
            <option value="6">6 Months</option>
            <option value="10">10 Months</option>
            <option value="12">12 Months</option>
          </select>

          <div>

            <label>

              <input
                type="radio"
                name="trainer"
                value="Trainer"
                checked={register.trainer === "Trainer"}
                onChange={handleChange}
              />

              Trainer

            </label>

            &nbsp;&nbsp;

            <label>

              <input
                type="radio"
                name="trainer"
                value="Personal Trainer"
                checked={register.trainer === "Personal Trainer"}
                onChange={handleChange}
              />

              Personal Trainer

            </label>

          </div>

          <select
            name="paymentmode"
            value={register.paymentmode}
            onChange={handleChange}
            required
          >
            <option value="">Payment Mode</option>
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
          </select>

          <button type="submit">
            Submit
          </button>

        </form>

        <div
          onClick={() => navigate("/runningpage")}
          style={{
            cursor: "pointer",
            marginTop: "20px",
            fontWeight: "bold"
          }}
        >
          Back
        </div>

      </div>

      <Outlet />
    </>
  );
}