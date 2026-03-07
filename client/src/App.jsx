// import { useState, useEffect } from "react";
// import API from "./api/api";

// function App() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [pickup, setPickup] = useState("");
//   const [destination, setDestination] = useState("");
//   const [rides, setRides] = useState([]);

//   const register = async () => {
//     try {
//       await API.post("/auth/register", {
//         name: "Test User",
//         email: email.trim(),
//         password: password.trim(),
//         role: "rider"
//       });
  
//       alert("Registered Successfully. Now Login.");
//     } catch (err) {
//       console.log(err);
//       alert("Registration Failed");
//     }
//   };
  
//   const login = async () => {
//     try {
//       const res = await API.post("/auth/login", {
//         email: email.trim(),
//         password: password.trim(),
//       });
//       localStorage.setItem("token", res.data.token);
//       alert("Login Successful");
//       fetchRides();
//     } catch (err) {
//       alert("Login Failed");
//     }
//   };

//   const fetchRides = async () => {
//     try {
//       const res = await API.get("/rides");
//       setRides(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const createRide = async () => {
//     try {
//       await API.post("/rides", { pickup, destination });
//       alert("Ride Created");
//       fetchRides();
//     } catch (err) {
//       alert("Error Creating Ride");
//     }
//   };

//   const acceptRide = async (id) => {
//     await API.put(`/rides/${id}/accept`);
//     fetchRides();
//   };

//   const completeRide = async (id) => {
//     await API.put(`/rides/${id}/complete`);
//     fetchRides();
//   };

//   useEffect(() => {
//     if (localStorage.getItem("token")) {
//       fetchRides();
//     }
//   }, []);

//   return (
//     <div style={{ padding: "40px" }}>
//       <h2>Cab Booking App</h2>

//       <h3>Register / Login</h3>
//       <input
//         placeholder="Email"
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <br /><br />
//       <input
//         placeholder="Password"
//         type="password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <br /><br />
//       <button onClick={register}>Register</button>
//       <button onClick={login} style={{ marginLeft: "10px" }}>
//         Login
//       </button>

//       <hr />

//       <h3>Create Ride</h3>
//       <input
//         placeholder="Pickup"
//         onChange={(e) => setPickup(e.target.value)}
//       />
//       <br /><br />
//       <input
//         placeholder="Destination"
//         onChange={(e) => setDestination(e.target.value)}
//       />
//       <br /><br />
//       <button onClick={createRide}>Create Ride</button>

//       <hr />

//       <h3>All Rides</h3>

//       {rides.map((ride) => (
//         <div
//           key={ride._id}
//           style={{
//             border: "1px solid black",
//             padding: "10px",
//             marginBottom: "10px",
//           }}
//         >
//           <p><b>Pickup:</b> {ride.pickup}</p>
//           <p><b>Destination:</b> {ride.destination}</p>
//           <p><b>Status:</b> {ride.status}</p>

//           {ride.status === "pending" && (
//             <button onClick={() => acceptRide(ride._id)}>
//               Accept
//             </button>
//           )}

//           {ride.status === "accepted" && (
//             <button onClick={() => completeRide(ride._id)}>
//               Complete
//             </button>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const testBackend = async () => {
    const res = await fetch("http://localhost:5000");
    const data = await res.text();
    setMessage(data);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Cab Booking App</h1>

      <button onClick={testBackend}>
        Test Backend Connection
      </button>

      <p>{message}</p>
    </div>
  );
}

export default App;