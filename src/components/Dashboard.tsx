
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const progressData = [
  { day: "Mon", xp: 200 },
  { day: "Tue", xp: 300 },
  { day: "Wed", xp: 400 },
  { day: "Thu", xp: 350 },
  { day: "Fri", xp: 500 },
  { day: "Sat", xp: 600 },
  { day: "Sun", xp: 700 },
];


const Dashboard: React.FC = () => (
  <div className="w-full max-w-5xl mx-auto my-8">
    <h2 className="text-2xl font-bold mb-6 text-center">Learning Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-blue-100 rounded p-4 text-center shadow">
        <div className="text-3xl font-bold text-blue-600">1200</div>
        <div className="text-gray-700">XP Points</div>
      </div>
      <div className="bg-green-100 rounded p-4 text-center shadow">
        <div className="text-3xl font-bold text-green-600">7</div>
        <div className="text-gray-700">Day Streak</div>
      </div>
      <div className="bg-yellow-100 rounded p-4 text-center shadow">
        <div className="text-3xl font-bold text-yellow-600">92%</div>
        <div className="text-gray-700">Focus Score</div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">Progress Chart</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={progressData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="xp" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-2">Focus Over Time</h3>
        <div className="h-32 flex items-center justify-center text-gray-400">[Chart Placeholder]</div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-semibold mb-2">AI Study Chatbot</h3>
        <div className="text-gray-400">[Chatbot Widget]</div>
      </div>
      <div className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-semibold mb-2">Focus Detection</h3>
        <div className="text-gray-400">[Focus Detection Widget]</div>
      </div>
      <div className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-semibold mb-2">Smart Study Planner</h3>
        <div className="text-gray-400">[Planner Widget]</div>
      </div>
      <div className="bg-white rounded shadow p-4 mb-6">
        <h3 className="font-semibold mb-2">Notes Summarizer</h3>
        <div className="text-gray-400">[Notes Summarizer Widget]</div>
      </div>
      <div className="bg-white rounded shadow p-4 mb-6 md:col-span-2">
        <h3 className="font-semibold mb-2">Wellness Insights</h3>
        <div className="text-gray-400">[Wellness Insights Widget]</div>
      </div>
    </div>
  </div>
);

export default Dashboard;
