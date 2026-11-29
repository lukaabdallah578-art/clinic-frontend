import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:8081/api/offices";

function OfficeList() {
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState("");

  async function loadOffices() {
    try {
      const response = await axios.get(BASE_URL);
      setOffices(response.data);
    } catch (error) {
      console.error(error);
      alert("Could not load offices");
    }
  }

  useEffect(() => {
    loadOffices();
  }, []);

  async function deleteOffice(officeNumber) {
    if (!window.confirm(`Delete office ${officeNumber}?`)) {
      return;
    }

    try {
      const response = await axios.delete(`${BASE_URL}/${officeNumber}`);
      alert(response.data);
      loadOffices();
    } catch (error) {
      console.error(error);
      if (error.response?.status === 404) {
        alert("Office is not deleted (office number not found)");
      } else if (error.response?.data?.error) {
        alert(error.response.data.error);
      } else {
        alert("Office is not deleted");
      }
    }
  }

  const filteredOffices = offices.filter((office) => {
    const query = search.trim().toLowerCase();
    if (query === "") return true;
    return (
      office.name?.toLowerCase().includes(query) ||
      String(office.officeNumber).includes(query)
    );
  });

  return (
    <div style={{ backgroundColor: "white", color: "black", minHeight: "100vh" }}>
      <h1>AVAILABLE OFFICES</h1>
      <div>
        <label>Search</label>
        <input
          type="text"
          placeholder="Search by office name or office number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "350px" }}
        />
      </div>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Office Number</th>
            <th>Office Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredOffices.length === 0 ? (
            <tr>
              <td colSpan="3">No offices found</td>
            </tr>
          ) : (
            filteredOffices.map((office) => (
              <tr key={office.id}>
                <td>{office.officeNumber}</td>
                <td>{office.name}</td>
                <td>
                  <button onClick={() => deleteOffice(office.officeNumber)}>
                    DELETE
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OfficeList;
