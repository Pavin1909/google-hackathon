import React from "react";
import Navbar from "../components/Navbar";

const Profile: React.FC = () => (
  <>
    <Navbar />
    <main className="p-4">
      <div className="bg-white rounded shadow p-8 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <div className="text-gray-500">Profile details coming soon...</div>
      </div>
    </main>
  </>
);

export default Profile;
