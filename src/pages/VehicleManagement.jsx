import React, { useState, useEffect } from "react";
import api from "../api";

export default function VehicleManagement() {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({ LicensePlate: "", Model: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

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
      if (editingId) {
        await api.put(`/vehicles/${editingId}`, formData);
      } else {
        await api.post("/vehicles", formData);
      }
      setFormData({ LicensePlate: "", Model: "" });
      setEditingId(null);
      fetchVehicles();
    } catch (error) {
      console.error("Error saving vehicle:", error);
    }
  };

  const handleEdit = (vehicle) => {
    setEditingId(vehicle.VehicleID);
    setFormData({
      LicensePlate: vehicle.LicensePlate,
      Model: vehicle.Model,
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/vehicles/${id}`);
      fetchVehicles();
    } catch (error) {
      console.error("Error deleting vehicle:", error);
    }
  };

  return (
    <div>
      <h2>Vehicle Management</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="LicensePlate"
          value={formData.LicensePlate}
          onChange={handleInputChange}
          placeholder="License Plate"
          required
        />
        <input
          name="Model"
          value={formData.Model}
          onChange={handleInputChange}
          placeholder="Model"
          required
        />
        <button type="submit">{editingId ? "Update" : "Add"} Vehicle</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setFormData({ LicensePlate: "", Model: "" }); }}>
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>License Plate</th>
            <th>Model</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v.VehicleID}>
              <td>{v.VehicleID}</td>
              <td>{v.LicensePlate}</td>
              <td>{v.Model}</td>
              <td>
                <button onClick={() => handleEdit(v)}>Edit</button>
                <button onClick={() => handleDelete(v.VehicleID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
