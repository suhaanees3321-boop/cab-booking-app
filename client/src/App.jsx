import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useState, useEffect } from "react";
import API from "./api/api";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function LocationMarker({ setPickup }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      setPickup(`${lat}, ${lng}`);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>Pickup Location</Popup>
    </Marker>
  );
}

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [rides, setRides] = useState([]);

  const register = async () => {
    try {
      await API.post("/auth/register", {
        name: "Test User",
        email: email.trim(),
        password: password.trim(),
        role: "rider"
      });
  
      alert("Registered Successfully. Now Login.");
    } catch (err) {
      console.log(err);
      alert("Registration Failed");
    }
  };
  
  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });
      localStorage.setItem("token", res.data.token);
      alert("Login Successful");
      fetchRides();
    } catch (err) {
      alert("Login Failed");
    }
  };

  const fetchRides = async () => {
    try {
      const res = await API.get("/rides");
      setRides(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const createRide = async () => {
    try {
      await API.post("/rides", { pickup, destination });
      alert("Ride Created");
      fetchRides();
    } catch (err) {
      alert("Error Creating Ride");
    }
  <MapContainer
  center={[20.5937, 78.9629]}
  zoom={5}
  style={{ height: "300px", width: "100%" }}
>
  <TileLayer
    attribution="© OpenStreetMap contributors"
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  <LocationMarkers
    setPickup={setPickup}
    setDestination={setDestination}
  />
</MapContainer>

  };


  const acceptRide = async (id) => {
    await API.put(`/rides/${id}/accept`);
    fetchRides();
  };

  const completeRide = async (id) => {
    await API.put(`/rides/${id}/complete`);
    fetchRides();
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      fetchRides();
    }
  }, []);

 
  function LocationMarkers({ setPickup, setDestination }) {
    const [pickupPos, setPickupPos] = useState(null);
    const [destPos, setDestPos] = useState(null);
  
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
  
        if (!pickupPos) {
          setPickupPos([lat, lng]);
          setPickup(`${lat}, ${lng}`);
          alert("Pickup selected");
        } else {
          setDestPos([lat, lng]);
          setDestination(`${lat}, ${lng}`);
          alert("Destination selected");
        }
      }
    });
  
    return (
      <>
        {pickupPos && (
          <Marker position={pickupPos}>
            <Popup>Pickup</Popup>
          </Marker>
        )}
  
        {destPos && (
          <Marker position={destPos}>
            <Popup>Destination</Popup>
          </Marker>
        )}
      </>
    );
  }
  return (
    <div style={{
      fontFamily: "Arial",
      background: "#f4f6f8",
      minHeight: "100vh",
      padding: "40px"
    }}>
      
      <h1 style={{ textAlign: "center" }}>🚖 Cab Booking App</h1>
  
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
        maxWidth: "500px",
        margin: "auto"
      }}>
        <h3>Register / Login</h3>
  
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
  
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
  
        <button onClick={register}>Register</button>
  
        <button onClick={login} style={{ marginLeft: "10px" }}>
          Login
        </button>
      </div>
  
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
        maxWidth: "500px",
        margin: "auto"
      }}>
        <h3>Create Ride</h3>
  
        <input
          placeholder="Pickup"
          onChange={(e) => setPickup(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
  
        <input
          placeholder="Destination"
          onChange={(e) => setDestination(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
  
        <button onClick={createRide}>Create Ride</button>
      </div>

      <h3>Select Pickup Location</h3>

<MapContainer
  center={[20.5937, 78.9629]}
  zoom={5}
  style={{ height: "300px", width: "100%" }}
>
  <TileLayer
    attribution='&copy; OpenStreetMap contributors'
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  <LocationMarker setPickup={setPickup} />
</MapContainer>
  
      <div style={{ maxWidth: "500px", margin: "auto" }}>
        <h3>All Rides</h3>
  
        {rides.map((ride) => (
          <div key={ride._id} style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            background: "white"
          }}>
            <p><b>Pickup:</b> {ride.pickup}</p>
            <p><b>Destination:</b> {ride.destination}</p>
            <p><b>Status:</b> {ride.status}</p>
  
            {ride.status === "pending" && (
              <button onClick={() => acceptRide(ride._id)}>
                Accept
              </button>
            )}
  
            {ride.status === "accepted" && (
              <button onClick={() => completeRide(ride._id)}>
                Complete
              </button>
            )}
          </div>
        ))}
      </div>
  
    </div>
  );
}

export default App;
