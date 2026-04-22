//import { useState } from "react";

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e:any) => {
//     e.preventDefault();
//     const response = await fetch("http://localhost:8080/api/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username, password })
//     });
//     const data = await response.json();
//     if (data.success) {
//       // store token in localStorage or cookie
//       localStorage.setItem("token", data.token);
//     } else {
//       alert("Login failed");
//     }
//   };

//   return (
//     <form>
//       <input type ="text" value={username} onChange={e => setUsername(e.target.value)} />
//       <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
//       <button type="submit">Login</button>
//     </form>
//   );
// }

// export default App;

//working feb 5 2026
// import React, { useState } from "react";

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e:any) => {
//     e.preventDefault(); // prevent page reload
//     console.log("Username:", username);
//     console.log("Password:", password);
//     alert(`Username: ${username}\nPassword: ${password}`);
//   };

//   return (
//     <div style={{ margin: "50px" }}>
//       <h2>Login Form</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Username: </label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//         </div>
//         <br />
//         <div>
//           <label>Password: </label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;

//not working feb 5
// import React, { useState } from "react";

// declare const gadgets: any; // 👈 IMPORTANT

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     const url = "https://localhost:8080/api/login";

//     const postData = JSON.stringify({
//       username: username,
//       password: password
//     });

//     gadgets.io.makeRequest(url, handleResponse, {
//       method: "POST",
//       contentType: "application/json",
//       postData: postData,
//       headers: {
//         "Accept": "application/json"
//       }
//     });
//   };

//   const handleResponse = (response: any) => {
//     if (response.rc === 200) {
//       alert("Login successful");
//       console.log(response.text);
//     } else {
//       alert("Login failed");
//       console.error(response);
//     }
//   };

//   return (
//     <div style={{ margin: "50px" }}>
//       <h2>Login Form</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Username: </label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Password: </label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         <br />

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;

//working
// import React, { useState } from "react";

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   console.log("Before Submit:");
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log("After Submit:");
//     try {
      
//       const response = await fetch("http://localhost:8080/api/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         credentials: "include", // ⭐ session cookie
//         body: JSON.stringify({
//           username,
//           password
//         })
//       });
//       console.log("username:",username);

//       const text = await response.text();

//       if (response.ok) {
//         alert("Login successful");
//         console.log(text);
//       } else {
//         alert("Login failed");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     }
//   };

//   return (
//     <div style={{ margin: "50px" }}>
//       <h2>Login Form</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Username: </label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Password: </label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         <br />

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;
//working properly on 11-2-26
import React, { useState, useEffect } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [sessionStatus, setSessionStatus] = useState<string | null>(null);

  const checkSession = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/session", {
        method: "GET",
        credentials: "include"
      });

      if (response.ok) {
        const text = await response.text();
        setSessionStatus(text);
      } else {
        setSessionStatus("No active session");
      }
    } catch (err) {
      console.error(err);
      setSessionStatus("Error checking session");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ username, password })
      });

      const text = await response.text();

      if (response.ok) {
        alert("Login successful");
        console.log(text);
        await checkSession(); // ✅ session used
      } else {
        alert("Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  return (
    <div style={{ margin: "50px" }}>
      <h2>Login Form</h2>

      {sessionStatus && <p>{sessionStatus}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
