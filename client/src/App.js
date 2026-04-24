import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Chat from "./components/Chat";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

  // ✅ Logout function
  const handleLogout = () => {
    console.log("🚪 Logging out...");
    setUser(null);
    setShowLogin(true);
  };

  // ✅ If logged in → show chat
  if (user) {
    return <Chat user={user} onLogout={handleLogout} />;
  }

  return (
    <div>
      {showLogin ? (
        <Login setUser={setUser} setShowLogin={setShowLogin} />
      ) : (
        <Register setShowLogin={setShowLogin} />
      )}
    </div>
  );
}

export default App;