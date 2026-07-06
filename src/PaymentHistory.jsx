import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { CgProfile } from "react-icons/cg";

export const Payment = () => {

  const [state2, setState] = useState([]);
  const [search, setsearch] = useState("");

  useEffect(() => {

    const obj2 =
      JSON.parse(localStorage.getItem("newRegister")) || [];

    setState(obj2);

  }, []);

  const filteredData = state2.filter((user) =>

    user.name?.toLowerCase().includes(search.toLowerCase()) ||

    user.paymentmode?.toLowerCase().includes(search.toLowerCase()) ||

    user.date?.includes(search)

  );
    return (
    <>
      <div className="tablerow2">

        <div className="search1">
          <input
            type="search"
            name="search"
            value={search}
            onChange={(e) => setsearch(e.target.value)}
            placeholder="search text"
            required
          />
        </div>

        <div className="scrolling1">

          <table className="tt6" border="1">

            <thead>

              <tr>

                <th>S.No</th>
                <th>Profile</th>
                <th>Name</th>
                <th>Joining Date</th>
                <th>Fee Amount</th>

              </tr>

            </thead>

            <tbody>

              {filteredData.length > 0 ? (

                filteredData.map((user, index) => (

                  <tr key={user.id || index}>

                    <td className="rjb">{index + 1}</td>

                    <td>

                      {
                        user.profile ?

                        <img
                          src={user.profile}
                          alt="Profile"
                          className="rp1"
                        />

                        :

                        <CgProfile className="rp1" />

                      }

                    </td>

                    <td className="rjb">
                      {user.name}
                    </td>

                    <td className="rjb">
                      {user.date}
                    </td>

                    <td className="rjb">
                      {user.paymentmode}
                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      padding: "20px"
                    }}
                  >
                    No Records Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="fivestar1">
          <Outlet />
        </div>

      </div>
    </>
  );

};

export default Payment;