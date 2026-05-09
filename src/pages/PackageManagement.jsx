import React, { useState, useEffect } from "react";
import api from "../api";

export default function PackageManagement() {
  const [packages, setPackages] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({ Description: "", Weight: "", RouteID: "" });

  useEffect(() => {
    fetchPackages();
    fetchRoutes();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await api.get("/packages");
      setPackages(response.data);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  const fetchRoutes = async () => {
    try {
      const response = await api.get("/routes");
      setRoutes(response.data);
    } catch (error) {
      console.error("Error fetching routes:", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validation to prevent null values for foreign keys and required data
    if (!formData.Description || !formData.Weight || !formData.RouteID) {
      alert("All fields are required, including Route ID.");
      return;
    }

    try {
      await api.post("/packages", formData);
      setFormData({ Description: "", Weight: "", RouteID: "" });
      fetchPackages();
    } catch (error) {
      console.error("Error saving package:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/packages/${id}`);
      fetchPackages();
    } catch (error) {
      console.error("Error deleting package:", error);
    }
  };

  return (
    <div>
      <h2>Package Management</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="Description"
          value={formData.Description}
          onChange={handleInputChange}
          placeholder="Package Description"
          required
        />
        <input
          name="Weight"
          type="number"
          step="0.01"
          value={formData.Weight}
          onChange={handleInputChange}
          placeholder="Weight (lbs/kg)"
          required
        />
        <select name="RouteID" value={formData.RouteID} onChange={handleInputChange} required>
          <option value="">-- Select Route --</option>
          {routes.map((r) => (
            <option key={r.RouteID} value={r.RouteID}>
              ID: {r.RouteID} - {r.ServiceZone} ({r.Date})
            </option>
          ))}
        </select>
        <button type="submit">Add Package</button>
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Package ID</th>
            <th>Description</th>
            <th>Weight</th>
            <th>Route ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {packages.map((p) => (
            <tr key={p.PackageID}>
              <td>{p.PackageID}</td>
              <td>{p.Description}</td>
              <td>{p.Weight}</td>
              <td>{p.RouteID}</td>
              <td>
                <button onClick={() => handleDelete(p.PackageID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
