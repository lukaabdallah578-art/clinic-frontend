import { useState } from "react";
import axios from "axios";
import Button from "./Button";

function Office() {
  const [offNumber, setOffNumber] = useState("");
  const [offName, setOffName] = useState("");
  const [deleteNmbr, setDeleteNmbr] = useState("");

  async function saveOffice() {
    if (offName.trim() === "" || isNaN(offNumber) || offNumber.trim() === "") {
      alert("Enter a valid office number and name");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8081/api/offices", {
        officeNumber: Number(offNumber),
        name: offName,
      });

      if (response.status === 200 || response.status === 201) {
        alert("Office is saved");
        setOffNumber("");
        setOffName("");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Office is not saved");
    }
  }

  async function deleteOffice() {
    if (deleteNmbr.trim() === "" || isNaN(deleteNmbr)) {
      alert("Enter a valid office number");
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:8081/api/offices/${deleteNmbr}`
      );
      alert(response.data);
      setDeleteNmbr("");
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

  return (
    <div>
      <h1>OFFICE</h1>
      <div>
        <label>Office Number</label>
        <input
          type="text"
          value={offNumber}
          onChange={(e) => setOffNumber(e.target.value)}
        />
        <br />
        <label>Office Name</label>
        <input
          type="text"
          value={offName}
          onChange={(e) => setOffName(e.target.value)}
        />
        <br />
        <Button buttonLabel="SAVE" action={saveOffice} />
      </div>
      <h1>DELETE OFFICE</h1>
      <div>
        <label>Office Number</label>
        <input
          type="text"
          value={deleteNmbr}
          onChange={(e) => setDeleteNmbr(e.target.value)}
        />
        <br />
        <Button buttonLabel="DELETE" action={deleteOffice} />
      </div>
    </div>
  );
}

export default Office;