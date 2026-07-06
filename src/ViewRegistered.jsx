import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { IoMdDownload } from "react-icons/io";
import sv from "./assets/profile.png";

export default function ViewRegistered() {

  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [download, setDownload] = useState(false);

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("newRegister")) || [];

    setMembers(data);

  }, []);

  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmDelete) return;

    const updated = members.filter((member) => member.id !== id);

    setMembers(updated);

    localStorage.setItem(
      "newRegister",
      JSON.stringify(updated)
    );

    alert("Member deleted successfully.");

  };

  const downloadData = () => {

    const blob = new Blob(
      [JSON.stringify(members, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "GymMembers.json";

    link.click();

    URL.revokeObjectURL(url);

    setDownload(false);

  };

  const filteredMembers = members.filter((user) => {

    return (

      user.name?.toLowerCase().includes(search.toLowerCase()) ||

      String(user.age).includes(search) ||

      user.gender?.toLowerCase().includes(search.toLowerCase()) ||

      user.contactNumber?.includes(search) ||

      user.city?.toLowerCase().includes(search.toLowerCase())

    );

  });
    return (
    <>
      <div className="tablerow1">

        <div className="search">
          <input
            type="search"
            placeholder="Search Member..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="icc">

          <div
            className="iconic"
            onClick={() => {

              const sno = window.prompt("Enter S.No to Delete");

              if (!sno) return;

              const member = filteredMembers[Number(sno) - 1];

              if (!member) {

                alert("Invalid S.No");

                return;

              }

              handleDelete(member.id);

            }}
          >
            <MdDelete />
          </div>

          <div
            className="iconic"
            onClick={() => setDownload(true)}
          >
            <IoMdDownload />
          </div>

        </div>

        <div className="scrolling">

          <table className="tt5">

            <thead>

              <tr>

                <th>S.No</th>
                <th>Profile</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone No</th>
                <th>Location</th>

              </tr>

            </thead>

            <tbody>

              {filteredMembers.length === 0 ? (

                <tr>

                  <td colSpan="7">
                    No Members Found
                  </td>

                </tr>

              ) : (

                filteredMembers.map((user, index) => (

                  <tr key={user.id || index}>

                    <td>{index + 1}</td>

                    <td>

                      <img
                        src={user.profile || sv}
                        alt="profile"
                        className="rp"
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                          navigate("/runningpage/profile")
                        }
                      />

                    </td>

                    <td>{user.name}</td>

                    <td>{user.age}</td>

                    <td>{user.gender}</td>

                    <td>{user.contactNumber}</td>

                    <td>{user.city}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <Outlet />

      {download && (

        <div className="del1">

          <div className="su1">

            <h2>
              Download Member Details?
            </h2>

            <div className="b11">

              <button
                className="gst14"
                onClick={downloadData}
              >
                Sure
              </button>

              <button
                className="gst13"
                onClick={() => setDownload(false)}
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