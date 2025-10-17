// import React, { useState } from "react";
// import { Bell, Users, Trash2, Settings } from "lucide-react";
// import { deleteAllNotesAndMoods } from "../api"; // Adjust the import path to your api.ts file

// const SettingsPage = () => {
//   const [weeklyInsights, setWeeklyInsights] = useState(false);
//   const [emailNotifications, setEmailNotifications] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [users, setUsers] = useState([
//     // "opeyemifashina80@gmail.com",
//     // "",
//   ]);
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleAddUser = () => {
//     if (userEmail && !users.includes(userEmail)) {
//       setUsers([...users, userEmail]);
//       setUserEmail("");
//     }
//   };

//   const handleRemoveUser = (email) => {
//     setUsers(users.filter((u) => u !== email));
//   };

//   const handleDeleteAll = async () => {
//     if (!window.confirm("Are you sure you want to permanently delete all data?"))
//       return;

//     try {
//       setIsDeleting(true);
//       setMessage("");

//       const result = await deleteAllNotesAndMoods();
//       setMessage(result.message || "All data deleted successfully!");
//     } catch (error) {
//       console.error("Delete failed:", error);
//       setMessage("Error deleting data. Please try again.");
//     } finally {
//       setIsDeleting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-start bg-gradient-to-b from-[#FEF2F2] via-[#FEF2F2] to-[#FAF5FF] px-4 sm:px-6 lg:px-12 py-10">
//       <div className="w-full max-w-3xl space-y-6">
//         {/* Header */}
//         <div>
//           <h2 className="flex items-center space-x-2 text-lg sm:text-xl font-sans text-[#0A0A0A]">
//             <Settings className="w-6 h-6 text-[#9810FA]" />
//             <span>Settings</span>
//           </h2>
//           <p className="text-[#4A5565] text-sm sm:text-base font-sans mt-1">
//             Customize your Mood Notes experience
//           </p>
//         </div>

//         {/* User Management */}
//         <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
//           <div className="flex items-center space-x-2 mb-3">
//             <Users className="w-5 h-5 text-gray-600" />
//             <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
//               User Management
//             </h3>
//           </div>

//           {/* Input Field */}
//           <div className="flex flex-col sm:flex-row sm:space-x-2 gap-2 mb-4">
//             <input
//               type="email"
//               value={userEmail}
//               onChange={(e) => setUserEmail(e.target.value)}
//               placeholder="Input the email of user to be added..."
//               className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
//             />
//             <button
//               onClick={handleAddUser}
//               className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 text-sm w-full sm:w-auto"
//             >
//               Add User
//             </button>
//           </div>

//           {/* Added Users */}
//           <div className="space-y-3">
//             {users.map((user, index) => (
//               <div
//                 key={index}
//                 className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-green-50 border border-green-100 rounded-lg px-3 py-2 space-y-2 sm:space-y-0"
//               >
//                 <p className="text-gray-700 text-sm break-all">
//                   {index + 1}. {user}
//                 </p>
//                 <button
//                   onClick={() => handleRemoveUser(user)}
//                   className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-lg flex items-center justify-center space-x-1 border border-red-200 hover:bg-red-200"
//                 >
//                   <Trash2 className="w-3 h-3" />
//                   <span>Remove</span>
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Danger Zone */}
//         <div className="bg-[#FEF2F2] border border-[#FFC9C9] rounded-[10px] p-5">
//           <div className="flex items-center space-x-2 mb-2">
//             <Trash2 className="w-5 h-5 text-[#9F0712]" />
//             <p className="font-sans text-sm sm:text-base text-[#9F0712]">
//               Danger Zone
//             </p>
//           </div>
//           <p className="text-sm sm:text-base font-sans text-[#C10007] mb-3">
//             Permanently delete all your notes and data. This action cannot be
//             undone.
//           </p>
//           <button
//             onClick={handleDeleteAll}
//             disabled={isDeleting}
//             className={`${
//               isDeleting
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-[#D4183D] hover:bg-red-700"
//             } text-white px-4 py-2 rounded-[8px] text-sm sm:text-base font-sans w-full sm:w-auto`}
//           >
//             {isDeleting ? "Deleting..." : "Delete All Data"}
//           </button>

//           {message && (
//             <p className="mt-3 text-sm text-center text-[#9F0712]">{message}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SettingsPage;

import React, { useState } from "react";
import { Bell, Users, Trash2, Settings } from "lucide-react";
import { deleteAllNotesAndMoods, addUser } from "../api"; // Import addUser

const SettingsPage = () => {
  const [weeklyInsights, setWeeklyInsights] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [users, setUsers] = useState([]); // List of added emails
  const [isAdding, setIsAdding] = useState(false); // Loading state for adding user
  const [message, setMessage] = useState(""); // For success/error messages
  const [isDeleting, setIsDeleting] = useState(false);

  const handleAddUser = async () => {
    if (!userEmail) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (users.includes(userEmail)) {
      setMessage("This email is already added.");
      return;
    }

    try {
      setIsAdding(true);
      setMessage("");

      // Call the addUser API
      const result = await addUser({ email: userEmail });
      setUsers([...users, userEmail]);
      setUserEmail("");
      setMessage(result.message || "Sharing link sent successfully!");
    } catch (error) {
      console.error("Add user failed:", error);
      setMessage(
        error.response?.data?.message || "Failed to add user. Please try again."
      );
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemoveUser = (email) => {
    setUsers(users.filter((u) => u !== email));
    setMessage(`Removed ${email} from the list.`);
  };

  const handleDeleteAll = async () => {
    if (
      !window.confirm("Are you sure you want to permanently delete all data?")
    )
      return;

    try {
      setIsDeleting(true);
      setMessage("");

      const result = await deleteAllNotesAndMoods();
      setMessage(result.message || "All data deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      setMessage("Error deleting data. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-gradient-to-b from-[#FEF2F2] via-[#FEF2F2] to-[#FAF5FF] px-4 sm:px-6 lg:px-12 py-10">
      <div className="w-full max-w-3xl space-y-6">
        {/* Header */}
        <div>
          <h2 className="flex items-center space-x-2 text-lg sm:text-xl font-sans text-[#0A0A0A]">
            <Settings className="w-6 h-6 text-[#9810FA]" />
            <span>Settings</span>
          </h2>
          <p className="text-[#4A5565] text-sm sm:text-base font-sans mt-1">
            Customize your Mood Notes experience
          </p>
        </div>

        {/* User Management */}
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
              User Management
            </h3>
          </div>

          {/* Input Field */}
          <div className="flex flex-col sm:flex-row sm:space-x-2 gap-2 mb-4">
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Input the email of user to be added..."
              className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
              disabled={isAdding}
            />
            <button
              onClick={handleAddUser}
              disabled={isAdding}
              className={`${
                isAdding
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              } text-white px-4 py-2 rounded-lg text-sm w-full sm:w-auto`}
            >
              {isAdding ? "Adding..." : "Add User"}
            </button>
          </div>

          {/* Added Users */}
          <div className="space-y-3">
            {users.length > 0 ? (
              users.map((user, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-green-50 border border-green-100 rounded-lg px-3 py-2 space-y-2 sm:space-y-0"
                >
                  <p className="text-gray-700 text-sm break-all">
                    {index + 1}. {user}
                  </p>
                  <button
                    onClick={() => handleRemoveUser(user)}
                    className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-lg flex items-center justify-center space-x-1 border border-red-200 hover:bg-red-200"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No users added yet.</p>
            )}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#FEF2F2] border border-[#FFC9C9] rounded-[10px] p-5">
          <div className="flex items-center space-x-2 mb-2">
            <Trash2 className="w-5 h-5 text-[#9F0712]" />
            <p className="font-sans text-sm sm:text-base text-[#9F0712]">
              Danger Zone
            </p>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#C10007] mb-3">
            Permanently delete all your notes and data. This action cannot be
            undone.
          </p>
          <button
            onClick={handleDeleteAll}
            disabled={isDeleting}
            className={`${
              isDeleting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#D4183D] hover:bg-red-700"
            } text-white px-4 py-2 rounded-[8px] text-sm sm:text-base font-sans w-full sm:w-auto`}
          >
            {isDeleting ? "Deleting..." : "Delete All Data"}
          </button>

          {message && (
            <p
              className={`mt-3 text-sm text-center ${
                message.includes("Error") || message.includes("Failed")
                  ? "text-[#C10007]"
                  : "text-[#016630]"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
