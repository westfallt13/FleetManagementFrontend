import React, { useState, useEffect } from "react";
import api from "../api";

export default function DriverManagement() {
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({ Name: "", LicenseType: "", VehicleID: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDrivers();
    fetchVehicles();
  }, []);

  const fetchDrivers = async () => {
    try {
      const response = await api.get("/drivers");
      setDrivers(response.data);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  const fetchVehicles = async () => {
    try {
      const response = await api.get("/vehicles");
      setVehicles(response.data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (payload.VehicleID === "") {
        payload.VehicleID = null;
      }
      if (editingId) {
        await api.put(`/drivers/${editingId}`, payload);
      } else {
        await api.post("/drivers", payload);
      }
      setFormData({ Name: "", LicenseType: "", VehicleID: "" });
      setEditingId(null);
      fetchDrivers();
    } catch (error) {
      console.error("Error saving driver:", error);
    }
  };

  const handleEdit = (driver) => {
    setEditingId(driver.DriverID);
    setFormData({
      Name: driver.Name,
      LicenseType: driver.LicenseType,
      VehicleID: driver.VehicleID || "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/drivers/${id}`);
      fetchDrivers();
    } catch (error) {
      console.error("Error deleting driver:", error);
    }
  };

  return (
    <div>
      <h2>Driver Management</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="Name"
          value={formData.Name}
          onChange={handleInputChange}
          placeholder="Driver Name"
          required
        />
        <input
          name="LicenseType"
          value={formData.LicenseType}
          onChange={handleInputChange}
          placeholder="License Type"
          required
        />
        <select name="VehicleID" value={formData.VehicleID} onChange={handleInputChange}>
          <option value="">-- No Vehicle Assigned --</option>
          {vehicles.map((v) => (
            <option key={v.VehicleID} value={v.VehicleID}>
              {v.LicensePlate} - {v.Model}
            </option>
          ))}
        </select>
        <button type="submit">{editingId ? "Update" : "Add"} Driver</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setFormData({ Name: "", LicenseType: "", VehicleID: "" }); }}>
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>License Type</th>
            <th>Assigned Vehicle ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map((d) => (
            <tr key={d.DriverID}>
              <td>{d.DriverID}</td>
              <td>{d.Name}</td>
              <td>{d.LicenseType}</td>
              <td>{d.VehicleID || "None"}</td>
              <td>
                <button onClick={() => handleEdit(d)}>Edit</button>
                <button onClick={() => handleDelete(d.DriverID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
