
import React from "react";
import Navbar from "../components/Navbar";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/firebase";

const Login: React.FC = () => {
  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
      // Optionally redirect or show success
    } catch (error) {
      alert("Sign in failed. Check console for details.");
      console.error(error);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <div className="bg-white rounded shadow p-8 max-w-sm w-full">
        <h2 className="text-2xl font-bold mb-4">Sign in to NeuraLearn</h2>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
          onClick={handleSignIn}
        >
          Sign in with Google
        </button>
      </div>
    </main>
  );
};

export default Login;
