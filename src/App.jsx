// function MyButton() {
//   return <button>I'm a button</button>;
// }

// const profile = {
//   name: "John Doe",
//   imageUrl: "https://picsum.photos/200/300",
//   imageSize: 90,
//   online: false,
//   hobbies: [
//     {
//       name: "Reading",
//       isFav: true,
//     },
//     {
//       name: "Traveling",
//     },
//     {
//       name: "Gaming",
//       isFav: true,
//     },
//     {
//       name: "Cooking",
//     },
//     {
//       name: "Hiking",
//     },
//     {
//       name: "Coding",
//       isFav: true,
//     },
//   ],
// };

// const Dashboard = ({ userProfile, isLoggedIn }) => {
//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <p>Welcome back, {userProfile.name}!</p>
//       <span>{isLoggedIn ? "You are logged in." : "Please log in."}</span>
//     </div>
//   );
// };

// function Login() {
//   return (
//     <div>
//       <h2>Login</h2>
//       <p>Please log in to continue.</p>
//     </div>
//   );
// }

// export default function App() {
//   const user = profile; // Change to an object like { name: "Alice" } to simulate a logged-in user
//   const isLoggedIn = !!user;

//   return (
//     <>
//       <div>
//         <h1>Welcome to my app</h1>
//         <MyButton />
//       </div>
//       <div>
//         <h2>This is my second div</h2>
//       </div>

//       <h1>About</h1>
//       <p>
//         Hello there.
//         <br />
//         How do you do?
//       </p>

//       <div>
//         <h2>{profile.name}</h2>

//         <img
//           className="avatar profile"
//           src={profile.imageUrl}
//           style={{
//             width: profile.imageSize,
//             height: profile.imageSize,
//             borderRadius: profile.imageSize / 2 + "px",
//             border: profile.online ? "2px solid green" : "2px solid red",
//           }}
//         />

//         <div>
//           <p>
//             Status:{" "}
//             {profile.online ? (
//               <span
//                 style={{
//                   color: "green",
//                   fontSize: "20px",
//                   animation: "pulse 1s infinite",
//                   animationDirection: "alternate",
//                 }}
//               >
//                 {" "}
//                 🟢{" "}
//               </span>
//             ) : (
//               <span
//                 style={{
//                   color: "red",
//                   fontSize: "20px",
//                   animation: "pulse 1s infinite",
//                   animationDirection: "alternate",
//                 }}
//               >
//                 {" "}
//                 🔴{" "}
//               </span>
//             )}
//           </p>
//         </div>

//         {isLoggedIn ? (
//           <Dashboard userProfile={user} isLoggedIn={isLoggedIn} />
//         ) : (
//           <Login />
//         )}

//         {/* Rendering */}
//         {isLoggedIn && (
//           <div>
//             <h3>Hobbies:</h3>
//             <ul>
//               {profile.hobbies.map((hobby, index) => (
//                 <li
//                   key={index}
//                   style={{
//                     fontWeight: hobby.isFav ? "bolder" : "normal",
//                   }}
//                 >
//                   {hobby.name}
//                   {hobby.isFav && <span>⭐</span>}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// import React, { useState } from "react";
// import Button from "./components/ui/Button";

// function App() {
//   //syntex for useState Hook
//   // const [state, setState] = useState(initialState);
//   let [count, setCount] = useState(0);
//   //syntex for useState Hook with initial state as a function
//   // const [state, setState] = useState(initialState);
//   const [name, setName] = useState("");

//   const [allStates, setAllStates] = useState({
//     count: 0,
//     name: "",
//     isLoading: false,
//     error: null,
//     data: null,
//     success: false,
//     failure: false,
//     pending: false,
//     cancelled: false,
//     aborted: false,
//   });

//   const handleClick = (event) => {
//     // count++;
//     // console.log("Count: ", count);
//     // setCount(count);
//     console.log(event)
//     // setCount(count + 1);
//     // console.log("Count: ", count);
//     setCount((prevCount) => prevCount + 2);
//     console.log("Count: ", count);
//     setAllStates((prevStates) => ({
//       ...prevStates,
//       count: prevStates.count + 2,
//     }));
//     console.log("All States: ", allStates);
//   };

//   const handleNameChange = (event) => {
//     console.log("Event Target Value: ", event.target.value);
//     setName(event.target.value);
//     setAllStates((prevStates) => ({
//       ...prevStates,
//       name: event.target.value,
//     }));
//     console.log("All States: ", allStates);
//   };

//   const handleAllStatesChange = (event) => {
//     console.log("Event Target Value: ", event.target.value);
//     setAllStates((prevStates) => ({
//       ...prevStates,
//       [event.target.name]: event.target.value,
//     }));
//     console.log("All States: ", allStates);
//   };

//   return (
//     <div>
//       <Button
//         className="bg-linear-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md hover:from-blue-600 hover:to-purple-600"
//         onClick={handleClick}
//       >
//         Click me
//       </Button>
//       <p className="text-2xl font-bold text-center">Count: {count}</p>
//       <input
//         type="text"
//         placeholder="Enter your name"
//         className="border-2 border-gray-300 rounded-md p-2"
//         value={name}
//         onChange={handleNameChange}
//       />
//       <input
//         type="text"
//         placeholder="Enter your name"
//         className="border-2 border-gray-300 rounded-md p-2"
//         value={allStates.name}
//         onChange={handleAllStatesChange}
//       />
//       <input
//         type="text"
//         placeholder="Enter your name"
//         className="border-2 border-gray-300 rounded-md p-2"
//         value={allStates.isLoading}
//         onChange={handleAllStatesChange}
//       />
     
//       <p className="text-2xl font-bold text-center">Name: {name}</p>
//       <code className="text-sm  max-w-sm">
//         {JSON.stringify(allStates, null, 2)}
//       </code>
//     </div>
//   );
// }

// export default App;


import React, { useState } from 'react'
import Button from './components/ui/Button'
function App() {

  const [appCount, setAppCount] = useState(0);
  const handleClick = () => {
    setAppCount(appCount + 1);
    console.log("App Count: ", appCount);
  }
  return (
    <div>
      <Button
        className="bg-linear-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md hover:from-blue-600 hover:to-purple-600"
        count={appCount}
        setCount={setAppCount}
      >
        Click me
      </Button>

      <Button
        className="bg-linear-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md hover:from-blue-600 hover:to-purple-600"
       
        count={appCount}
        setCount={setAppCount}
      >
        Click me
      </Button>

      <Button
        className="bg-linear-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md hover:from-blue-600 hover:to-purple-600"
       
        count={appCount}
        setCount={setAppCount}
      >
        Click me
      </Button>
    </div>
  )
}

export default App