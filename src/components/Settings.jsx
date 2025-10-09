import React, { useState } from "react";
import { Bell, Users, Trash2, Settings } from "lucide-react";

const SettingsPage = () => {
  const [weeklyInsights, setWeeklyInsights] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [users, setUsers] = useState([
    "opeyemifashina80@gmail.com",
    "samuelfastine@gmail.com",
  ]);

  const handleAddUser = () => {
    if (userEmail && !users.includes(userEmail)) {
      setUsers([...users, userEmail]);
      setUserEmail("");
    }
  };

  const handleRemoveUser = (email) => {
    setUsers(users.filter((u) => u !== email));
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-gradient-to-b from-[#FEF2F2] via-[#FEF2F2] to-[#FAF5FF]">
      <div className="w-full p-23 space-y-6">
        {/* Header */}
        <div>
          <h2 className="flex items-center space-x-2 text-[14px] font-sans text-[#0A0A0A]">
            <Settings className="w-6 h-6 text-[#9810FA]" />
            <span>Settings</span>
          </h2>
          <p className="text-[#4A5565] text-[14px] font-sans mt-1">
            Customize your Mood Notes experience
          </p>
        </div>

        {/* Notifications & Reminders */}
        {/* <div className="bg-white border border-[#0000001A] rounded-[14px] p-5">
          <div className="flex items-center space-x-2 mb-3">
            <Bell className="w-5 h-5 text-gray-600" />
            <p className="font-sans text-[#0A0A0A] text-[14px]">
              Notifications & Reminders
            </p>
          </div>

          <div className="space-y-3">
            
            <div className="flex justify-between items-center border-t pt-3">
              <div>
                <p className="font-medium text-gray-800">Weekly Insights</p>
                <p className="text-sm text-gray-500">
                  Receive weekly mood insights and summaries
                </p>
              </div>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={weeklyInsights}
                  onChange={() => setWeeklyInsights(!weeklyInsights)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-purple-500 relative">
                  <div className="absolute top-0.5 left-[2px] bg-white w-5 h-5 rounded-full transition-all peer-checked:translate-x-5"></div>
                </div>
              </label>
            </div>

            
            <div className="flex justify-between items-center border-t pt-3">
              <div>
                <p className="font-medium text-gray-800">Email Notifications</p>
                <p className="text-sm text-gray-500">
                  Get notifications via email
                </p>
              </div>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={() => setEmailNotifications(!emailNotifications)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-purple-500 relative">
                  <div className="absolute top-0.5 left-[2px] bg-white w-5 h-5 rounded-full transition-all peer-checked:translate-x-5"></div>
                </div>
              </label>
            </div>
          </div>
        </div> */}

        {/* User Management */}
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-800">User Management</h3>
          </div>

          {/* Input Field */}
          <div className="flex space-x-2 mb-4">
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Input the email of user to be added..."
              className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
            />
            <button
              onClick={handleAddUser}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
            >
              Add User
            </button>
          </div>

          {/* Added Users */}
          <div className="space-y-3">
            {users.map((user, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-green-50 border border-green-100 rounded-lg px-3 py-2"
              >
                <p className="text-gray-700 text-sm">
                  {index + 1}. {user}
                </p>
                <button
                  onClick={() => handleRemoveUser(user)}
                  className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-lg flex items-center space-x-1 border border-red-200"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove User</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#FEF2F2] border border-[#FFC9C9] rounded-[10px] p-5">
          <div className="flex items-center space-x-2 mb-2">
            <Trash2 className="w-5 h-5 text-[#9F0712]" />
            <p className="font-sans text-[14px] text-[#9F0712]">Danger Zone</p>
          </div>
          <p className="text-[14px] font-sans text-[#C10007] mb-3">
            Permanently delete all your notes and data. This action cannot be
            undone.
          </p>
          <button className="bg-[#D4183D] hover:bg-red-700 text-white px-4 py-2 rounded-[8px] text-[14px] font-sans">
            Delete All Data
          </button>
        </div>

        {/* Save Button */}
        {/* <div className="flex justify-end">
          <button className="bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white px-6 py-2 rounded-lg shadow hover:opacity-90">
            Save All Changes
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default SettingsPage;
