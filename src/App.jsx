function MyButton() {
  return (
    <button>
      I'm a button
    </button>
  );
}

const profile = {
  name: "John Doe",
  imageUrl: "https://picsum.photos/200/300",
  imageSize: 90,
  online: false,
  hobbies: [
    {
      name: "Reading",
      isFav : true
    },
    {
      name: "Traveling"
    },
    {
      name: "Gaming",
      isFav: true,

    },
    {
      name: "Cooking"
    },
    {
      name: "Hiking"
    },
    {
      name: "Coding",
      isFav: true
    }
  ],



}


const Dashboard = ({ userProfile,isLoggedIn}) => {
  
  return (
    <div >
      <h2>Dashboard</h2>
      <p>Welcome back, {userProfile.name}!</p>
      <span>{isLoggedIn ? "You are logged in." : "Please log in."}</span>
    </div>
  )
}

function Login() {
  return (
    <div >
      <h2>Login</h2>
      <p>Please log in to continue.</p>

    </div>
  )
}

export default function App() {

  const user = profile; // Change to an object like { name: "Alice" } to simulate a logged-in user
  const isLoggedIn = !!user;

  return (
    <>
      <div>
        <h1>Welcome to my app</h1>
        <MyButton />
      </div>
      <div>
        <h2>This is my second div</h2>
      </div>

      <h1>About</h1>
      <p>Hello there.<br />How do you do?</p>

      <div>
        <h2>{profile.name}</h2>

        <img className="avatar profile" src={profile.imageUrl} style={{ width: profile.imageSize, height: profile.imageSize, borderRadius: profile.imageSize / 2 + "px", border: profile.online ? "2px solid green" : "2px solid red" }} />

        <div>
          <p>Status: {profile.online ? <span style={{ color: "green", fontSize: "20px", animation: "pulse 1s infinite", animationDirection: "alternate" }}> 🟢 </span> : <span style={{ color: "red", fontSize: "20px", animation: "pulse 1s infinite", animationDirection: "alternate" }}> 🔴 </span>}</p>
        </div>

       {
        isLoggedIn ? <Dashboard userProfile={user} isLoggedIn={isLoggedIn} /> : <Login />
       }

       {/* Rendering */}
       { isLoggedIn &&
        <div>
          <h3>Hobbies:</h3>
          <ul>
            {profile.hobbies.map((hobby, index) => (
              <li key={index} style={{
                fontWeight : hobby.isFav ? "bolder" : "normal"
              }}>{hobby.name}{hobby.isFav && <span>⭐</span>}</li>
            ))}
          </ul>
        </div>
}

      </div>
    </>
  );
}
