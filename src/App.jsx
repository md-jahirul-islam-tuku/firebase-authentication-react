import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import "./App.css";
import { auth } from "./assets/firebase.init";
import { useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const provider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();
  const handleGoogleSignIn = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleGithubSignIn = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleSignOut = () => {
    signOut(auth)
      .then(setUser(null))
      .catch((error) => console.log(error));
  };
  return (
    <>
      {!user ? (
        <>
          <button onClick={handleGoogleSignIn}>Sign In with Google</button>
          <button onClick={handleGithubSignIn}>Sign In with Github</button>
        </>
      ) : (
        <button onClick={handleSignOut}>Sign out</button>
      )}
      <div>
        <p>{user?.displayName}</p>
        <p>{user?.email}</p>
        <img src={user?.photoURL} alt="" />
      </div>
    </>
  );
}

export default App;
