import React, { useState, useEffect } from "react";
import { Book, Smile, Clock } from "lucide-react";
import { useParams } from "react-router-dom"; // For getting token from URL
import { getSharedNotes } from "../api"; // Import the new API function

const API_URL = "https://moodnote-jbpm.onrender.com";

const Notesboard = () => {
  const { token } = useParams(); // Extract token from URL (e.g., /notes/view/:token)
  const [sharedData, setSharedData] = useState({
    user: { username: "User" },
    notes: [],
    moods: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch shared notes and moods when component mounts
  useEffect(() => {
    const fetchSharedData = async () => {
      try {
        setLoading(true);
        const data = await getSharedNotes(token);
        setSharedData(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching shared notes:", err);
        setError(
          "Failed to load shared notes. The link may be invalid or expired."
        );
        setLoading(false);
      }
    };
    if (token) {
      fetchSharedData();
    } else {
      setError("No token provided in the URL.");
      setLoading(false);
    }
  }, [token]);

  // Format timestamp to readable date
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4] to-[#FAF5FF] flex items-center justify-center">
        <p className="text-[#4A5565] text-[16px]">Loading shared notes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4] to-[#FAF5FF] flex items-center justify-center">
        <p className="text-[#E17100] text-[16px]">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4] to-[#FAF5FF] p-6 sm:p-8 md:p-10 lg:p-20 lg:px-26 font-sans">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-sans text-[#0A0A0A] mb-2">
          Notes Shared by {sharedData.user.username}
        </h1>
        <p className="text-[16px] text-[#4A5565]">
          Explore the thoughts and moods shared with you.
        </p>
      </div>

      {/* Notes Section */}
      <div className="bg-white rounded-xl shadow-md mb-8">
        <div className="p-6">
          <h2 className="flex items-center text-[16px] font-sans text-[#0A0A0A] space-x-2 mb-4">
            <Book className="w-5 h-5 text-[#9810FA]" />
            <span>Shared Notes</span>
          </h2>
          {sharedData.notes.length > 0 ? (
            <ul className="space-y-4">
              {sharedData.notes.map((note) => (
                <li
                  key={note._id}
                  className="p-4 bg-gradient-to-r from-[#FAF5FF] to-[#F3E8FF] rounded-[8px] border border-[#E9D4FF]"
                >
                  <p className="text-[14px] text-[#4A5565] mb-2">
                    {note.content}
                  </p>
                  <p className="text-[12px] text-[#6E11B0] flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {formatDate(note.date)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-[#4A5565]">No notes shared yet.</p>
          )}
        </div>
      </div>

      {/* Moods Section */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="p-6">
          <h2 className="flex items-center text-[16px] font-sans text-[#0A0A0A] space-x-2 mb-4">
            <Smile className="w-5 h-5 text-[#00A63E]" />
            <span>Shared Moods</span>
          </h2>
          {sharedData.moods.length > 0 ? (
            <ul className="space-y-4">
              {sharedData.moods.map((mood) => (
                <li
                  key={mood._id}
                  className="p-4 bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] rounded-[8px] border border-[#B9F8CF]"
                >
                  <p className="text-[14px] text-[#4A5565] mb-2">
                    Mood:{" "}
                    <span className="capitalize font-semibold">
                      {mood.mood}
                    </span>{" "}
                    (Value: {mood.value})
                  </p>
                  <p className="text-[12px] text-[#016630] flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {formatDate(mood.timestamp)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-[#4A5565]">No moods shared yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notesboard;
