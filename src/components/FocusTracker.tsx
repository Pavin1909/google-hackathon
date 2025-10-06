import React from "react";


const FocusTracker: React.FC = () => (
  <div className="bg-white rounded shadow p-4 w-full max-w-md mx-auto my-8 flex flex-col items-center">
    <h2 className="text-lg font-bold mb-2">Focus Detection</h2>
    <div className="w-40 h-32 bg-gray-100 rounded mb-2 flex items-center justify-center text-gray-400">[Webcam]</div>
    <div className="text-green-600 font-semibold">Status: Focused</div>
    <div className="text-gray-400 text-xs mt-1">(MediaPipe/TensorFlow.js integration coming soon)</div>
  </div>
);

export default FocusTracker;
