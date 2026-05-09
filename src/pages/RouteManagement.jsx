import React, { useState, useEffect } from "react";
import api from "../api";

export default function RouteManagement() {
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({ Date: "", ServiceZone: "" });
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [routePackages, setRoutePackages] = useState([]);

  useEffect(() => {
    fetchRoutes();
  }, []);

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
    if (!formData.Date || !formData.ServiceZone) {
      alert("Both Date and ServiceZone are required.");
      return;
    }
    try {
      await api.post("/routes", formData);
      setFormData({ Date: "", ServiceZone: "" });
      fetchRoutes();
    } catch (error) {
      console.error("Error saving route:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/routes/${id}`);
      fetchRoutes();
      if (selectedRoute?.RouteID === id) {
        setSelectedRoute(null);
        setRoutePackages([]);
      }
    } catch (error) {
      console.error("Error deleting route:", error);
    }
  };

  const handleViewPackages = async (route) => {
    setSelectedRoute(route);
    try {
      const response = await api.get("/packages");
      // Filter packages client-side to find the ones matching the selected RouteID
      const pkgs = response.data.filter(p => p.RouteID === route.RouteID);
      setRoutePackages(pkgs);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  return (
    <div>
      <h2>Delivery Routes Management</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="Date"
          type="date"
          value={formData.Date}
          onChange={handleInputChange}
          required
        />
        <input
          name="ServiceZone"
          value={formData.ServiceZone}
          onChange={handleInputChange}
          placeholder="Service Zone"
          required
        />
        <button type="submit">Add Route</button>
      </form>

      <table border="1" cellPadding="10" style={{ marginBottom: "20px" }}>
        <thead>
          <tr>
            <th>Route ID</th>
            <th>Date</th>
            <th>Service Zone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((r) => (
            <tr key={r.RouteID}>
              <td>{r.RouteID}</td>
              <td>{r.Date}</td>
              <td>{r.ServiceZone}</td>
              <td>
                <button onClick={() => handleViewPackages(r)}>View Packages</button>
                <button onClick={() => handleDelete(r.RouteID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedRoute && (
        <div style={{ marginTop: "30px", borderTop: "2px solid #ccc", paddingTop: "20px" }}>
          <h3>Route Details (ID: {selectedRoute.RouteID})</h3>
          <p><strong>Date:</strong> {selectedRoute.Date}</p>
          <p><strong>Service Zone:</strong> {selectedRoute.ServiceZone}</p>
          
          <h4>Associated Packages</h4>
          {routePackages.length > 0 ? (
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>Package ID</th>
                  <th>Description</th>
                  <th>Weight</th>
                </tr>
              </thead>
              <tbody>
                {routePackages.map(p => (
                  <tr key={p.PackageID}>
                    <td>{p.PackageID}</td>
                    <td>{p.Description}</td>
                    <td>{p.Weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No packages assigned to this route.</p>
          )}
          <button onClick={() => setSelectedRoute(null)} style={{ marginTop: "10px" }}>Close Details</button>
        </div>
      )}
    </div>
  );
}
