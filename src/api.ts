// // // // src/api.ts

// // // import axios from "axios";

// // // const API_URL = "https://moodnote-jbpm.onrender.com";

// // // // Create an Axios instance with base URL
// // // const api = axios.create({
// // //   baseURL: API_URL,
// // //   headers: {
// // //     "Content-Type": "application/json",
// // //   },
// // // });

// // // // Interceptor to add JWT token to requests if available
// // // api.interceptors.request.use((config) => {
// // //   const token = localStorage.getItem("token");
// // //   if (token) {
// // //     config.headers.Authorization = `Bearer ${token}`;
// // //   }
// // //   return config;
// // // });

// // // // Auth API
// // // export const signup = async (data: {
// // //   email: string;
// // //   username: string;
// // //   password: string;
// // // }) => {
// // //   const response = await api.post("/auth/signup", data);
// // //   return response.data;
// // // };

// // // export const login = async (data: { identifier: string; password: string }) => {
// // //   const response = await api.post("/auth/login", data);
// // //   return response.data;
// // // };

// // // export const forgotPassword = async (data: { email: string }) => {
// // //   const response = await api.post("/auth/forgot", data);
// // //   return response.data;
// // // };

// // // export const changePassword = async (data: {
// // //   oldPassword: string;
// // //   newPassword: string;
// // // }) => {
// // //   const response = await api.post("/auth/change-password", data);
// // //   return response.data;
// // // };

// // // // Mood API
// // // export const saveMood = async (data: { mood: string }) => {
// // //   const response = await api.post("/moods/save", data);
// // //   return response.data;
// // // };
// // // // src/api.ts (add this export alongside others)

// // // export const getNotes = async () => {
// // //   const response = await api.get("/notes"); // Changed from "/notes/get-note"
// // //   return response.data.notes; // Returns array of notes
// // // };
// // // export const getWeeklyTrends = async () => {
// // //   const response = await api.get("/moods/weekly-trends");
// // //   return response.data;
// // // };

// // // export const getPieData = async () => {
// // //   const response = await api.get("/moods/pie-data");
// // //   return response.data;
// // // };

// // // export const getPositiveDays = async () => {
// // //   const response = await api.get("/moods/positive-days");
// // //   return response.data;
// // // };

// // // export const getRecentMoods = async () => {
// // //   const response = await api.get("/moods");
// // //   return response.data;
// // // };

// // // // Insight API
// // // export const getPatterns = async () => {
// // //   const response = await api.get("/insights/patterns");
// // //   return response.data;
// // // };

// // // export const getRecentInsights = async () => {
// // //   const response = await api.get("/insights/recent");
// // //   return response.data;
// // // };

// // // // Note API
// // // export const createNote = async (data: { content: string }) => {
// // //   const response = await api.post("/notes", data);
// // //   return response.data;
// // // };

// // // export const getDailyPrompt = async () => {
// // //   const response = await api.get("/notes/daily-prompt");
// // //   return response.data;
// // // };

// // // export const getTodayCount = async () => {
// // //   const response = await api.get("/notes/today-count");
// // //   return response.data;
// // // };

// // // export const getTotalCount = async () => {
// // //   const response = await api.get("/notes/total-count");
// // //   return response.data;
// // // };

// // // export const getStreak = async () => {
// // //   const response = await api.get("/notes/streak");
// // //   return response.data;
// // // };

// // // export const getWeekProgress = async () => {
// // //   const response = await api.get("/notes/week-progress");
// // //   return response.data;
// // // };

// // // // Profile API
// // // export const editProfile = async (data: {
// // //   name?: string;
// // //   email?: string;
// // //   password?: string;
// // // }) => {
// // //   const response = await api.put("/profile", data);
// // //   return response.data;
// // // };

// // // export const saveMoodAndNote = async (data: {
// // //   mood: string;
// // //   content: string;
// // // }) => {
// // //   const response = await api.post("/notes/mood-and-note", data);
// // //   return response.data;
// // // };

// // // export const getMoodsAndNotes = async (limit: number = 10) => {
// // //   const response = await api.get(`/notes/moods-note?limit=${limit}`);
// // //   return response.data;
// // // };

// // import axios from "axios";

// // const API_URL = "https://moodnote-jbpm.onrender.com";

// // // Create an Axios instance with base URL
// // const api = axios.create({
// //   baseURL: API_URL,
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// // });

// // // Interceptor to add JWT token to requests if available
// // api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token");
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// // // Auth API
// // export const signup = async (data: {
// //   email: string;
// //   username: string;
// //   password: string;
// // }) => {
// //   const response = await api.post("/auth/signup", data);
// //   return response.data;
// // };

// // export const login = async (data: { identifier: string; password: string }) => {
// //   const response = await api.post("/auth/login", data);
// //   return response.data;
// // };

// // export const forgotPassword = async (data: { email: string }) => {
// //   const response = await api.post("/auth/forgot", data);
// //   return response.data;
// // };

// // export const changePassword = async (data: {
// //   oldPassword: string;
// //   newPassword: string;
// // }) => {
// //   const response = await api.post("/auth/change-password", data);
// //   return response.data;
// // };

// // // Mood API
// // export const saveMood = async (data: { mood: string }) => {
// //   const response = await api.post("/moods/save", data);
// //   return response.data.data; // Return the inner data { entry }
// // };

// // export const getWeeklyTrends = async () => {
// //   const response = await api.get("/moods/trends");
// //   return response.data.data; // { mon: avg, ... }
// // };

// // export const getPieData = async () => {
// //   const response = await api.get("/moods/pie-data");
// //   return response.data.data; // { negative: count, ... }
// // };

// // export const getPositiveDays = async () => {
// //   const response = await api.get("/moods/positive-days");
// //   return response.data.data; // { percentage, text }
// // };

// // export const getRecentMoods = async () => {
// //   const response = await api.get("/moods");
// //   return response.data.data; // Array of moods
// // };

// // // Insight API
// // export const getPatterns = async () => {
// //   const response = await api.get("/insights/patterns");
// //   return response.data.data; // { bestDays, ... }
// // };

// // export const getRecentInsights = async () => {
// //   const response = await api.get("/insights/recent");
// //   return response.data.data; // { positiveTrend, ... }
// // };

// // // Note API
// // export const getNotes = async () => {
// //   const response = await api.get("/notes");
// //   return response.data.data.notes; // Returns array of notes
// // };

// // export const createNote = async (data: { content: string }) => {
// //   const response = await api.post("/notes", data);
// //   return response.data.data; // { note }
// // };

// // export const getDailyPrompt = async () => {
// //   const response = await api.get("/notes/daily-prompt");
// //   return response.data.data; // { prompt }
// // };

// // export const getTodayCount = async () => {
// //   const response = await api.get("/notes/today-count");
// //   return response.data.data; // { count }
// // };

// // export const getTotalCount = async () => {
// //   const response = await api.get("/notes/total-count");
// //   return response.data.data; // { count }
// // };

// // export const getStreak = async () => {
// //   const response = await api.get("/notes/streak");
// //   return response.data.data; // { streak }
// // };

// // export const getWeekProgress = async () => {
// //   const response = await api.get("/notes/week-progress");
// //   return response.data.data; // { progress }
// // };

// // // Combined API
// // export const saveMoodAndNote = async (data: {
// //   mood: string;
// //   content: string;
// // }) => {
// //   const response = await api.post("/notes/mood-and-note", data);
// //   return response.data.data; // { moodEntry, note }
// // };

// // export const getMoodsAndNotes = async (limit: number = 10) => {
// //   const response = await api.get(`/notes/moods-note?limit=${limit}`);
// //   return response.data.data; // { moods, notes }
// // };

// // // Profile API
// // export const editProfile = async (data: {
// //   name?: string;
// //   email?: string;
// //   password?: string;
// // }) => {
// //   const response = await api.put("/profile", data);
// //   return response.data.data; // { userData }
// // };
// // // Profile/Auth API (add after editProfile)
// // export const getMe = async () => {
// //   const response = await api.get("/auth/me");
// //   return response.data.data; // { id, email, username }
// // };

// // api.ts
// import axios from "axios";

// const API_URL = "http://localhost:5000";

// // Create an Axios instance with base URL
// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Interceptor to add JWT token to requests if available
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Response interceptor to handle 401 errors globally
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem("token"); // Clear invalid token
//       window.location.href = "/login"; // Redirect to login (adjust path if needed)
//     }
//     return Promise.reject(error);
//   }
// );

// // Auth API
// // export const signup = async (data: {
// //   email: string;
// //   username: string;
// //   password: string;
// // }) => {
// //   const response = await api.post("/auth/signup", data);
// //   return response.data;
// // };
// // Auth API
// export const signup = async (data: {
//   email: string;
//   username: string;
//   password: string;
// }) => {
//   const response = await api.post("/auth/signup", data);
//   // Save token on successful signup (consistent with login)
//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//   }
//   return response.data;
// };
// export const login = async (data: { identifier: string; password: string }) => {
//   const response = await api.post("/auth/login", data);
//   // Assuming response.data includes { token }, save it here
//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//   }
//   return response.data;
// };

// export const forgotPassword = async (data: { email: string }) => {
//   const response = await api.post("/auth/forgot", data);
//   return response.data;
// };

// export const changePassword = async (data: {
//   oldPassword: string;
//   newPassword: string;
// }) => {
//   const response = await api.post("/auth/change-password", data);
//   return response.data;
// };

// // Mood API
// export const saveMood = async (data: { mood: string }) => {
//   const response = await api.post("/moods/save", data);
//   return response.data.data; // Return the inner data { entry }
// };

// export const getWeeklyTrends = async () => {
//   const response = await api.get("/moods/trends");
//   return response.data.data; // { mon: avg, ... }
// };

// export const getPieData = async () => {
//   const response = await api.get("/moods/pie-data");
//   return response.data.data; // { negative: count, ... }
// };

// export const getPositiveDays = async () => {
//   const response = await api.get("/moods/positive-days");
//   return response.data.data; // { percentage, text }
// };

// export const getRecentMoods = async () => {
//   const response = await api.get("/moods");
//   return response.data.data; // Array of moods
// };

// // Insight API
// export const getPatterns = async () => {
//   const response = await api.get("/insights/patterns");
//   return response.data.data; // { bestDays, ... }
// };

// export const getRecentInsights = async () => {
//   const response = await api.get("/insights/recent");
//   return response.data.data; // { positiveTrend, ... }
// };

// // Note API
// export const getNotes = async () => {
//   const response = await api.get("/notes");
//   return response.data.data.notes; // Returns array of notes
// };

// export const createNote = async (data: { content: string }) => {
//   const response = await api.post("/notes", data);
//   return response.data.data; // { note }
// };

// export const getDailyPrompt = async () => {
//   const response = await api.get("/notes/daily-prompt");
//   return response.data.data; // { prompt }
// };

// export const getTodayCount = async () => {
//   const response = await api.get("/notes/today-count");
//   return response.data.data; // { count }
// };

// export const getTotalCount = async () => {
//   const response = await api.get("/notes/total-count");
//   return response.data.data; // { count }
// };

// export const getStreak = async () => {
//   const response = await api.get("/notes/streak");
//   return response.data.data; // { streak }
// };

// export const getWeekProgress = async () => {
//   const response = await api.get("/notes/week-progress");
//   return response.data.data; // { progress }
// };

// // Combined API
// export const saveMoodAndNote = async (data: {
//   mood: string;
//   content: string;
// }) => {
//   const response = await api.post("/notes/mood-and-note", data);
//   return response.data.data; // { moodEntry, note }
// };

// export const getMoodsAndNotes = async (limit: number = 10) => {
//   const response = await api.get(`/notes/moods-note?limit=${limit}`);
//   return response.data.data; // { moods, notes }
// };

// // Profile API
// export const editProfile = async (data: {
//   name?: string;
//   email?: string;
//   password?: string;
// }) => {
//   const response = await api.put("/profile", data);
//   return response.data.data; // { userData }
// };
// // Profile/Auth API (add after editProfile)
// export const getMe = async () => {
//   const response = await api.get("/auth/me");
//   return response.data.data; // { id, email, username }
// };

// api.ts
import axios from "axios";

const API_URL = "https://moodnote-jbpm.onrender.com";
// const API_URL = "http://localhost:5000";
// const API_URL = "https://mood-note-drab.vercel.app";
// Create an Axios instance with base URL
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add JWT token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log("Interceptor firing for", config.url, "- Token exists:", !!token); // Debug log
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log("Added Authorization header"); // Confirm
  }
  return config;
});

// Response interceptor to handle 401 errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token"); // Clear invalid token
      window.location.href = "/login"; // Redirect to login (adjust path if needed)
    }
    return Promise.reject(error);
  }
);
// api.ts (updated excerpts)

// ...

export const signup = async (data: {
  email: string;
  username: string;
  password: string;
}) => {
  const response = await api.post("/auth/signup", data);
  if (response.data.data?.token) {
    // Note: Added .data and optional chaining
    localStorage.setItem("token", response.data.data.token);
    console.log("Signup: Token saved to localStorage");
  }
  return response.data;
};

export const login = async (data: { identifier: string; password: string }) => {
  const response = await api.post("/auth/login", data);
  if (response.data.data?.token) {
    // Note: Added .data and optional chaining
    localStorage.setItem("token", response.data.data.token);
    console.log("Login: Token saved to localStorage");
  }
  return response.data;
};

// ...
// Auth API
// export const signup = async (data: {
//   email: string;
//   username: string;
//   password: string;
// }) => {
//   const response = await api.post("/auth/signup", data);
//   // Save token on successful signup (consistent with login)
//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//     console.log("Signup: Token saved to localStorage"); // Debug: Confirm save
//   }
//   return response.data;
// };

// export const login = async (data: { identifier: string; password: string }) => {
//   const response = await api.post("/auth/login", data);
//   // Assuming response.data includes { token }, save it here
//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//     console.log("Login: Token saved to localStorage"); // Debug: Confirm save
//   }
//   return response.data;
// };

export const forgotPassword = async (data: { email: string }) => {
  const response = await api.post("/auth/forgot", data);
  return response.data;
};

export const changePassword = async (data: {
  oldPassword: string;
  newPassword: string;
}) => {
  const response = await api.post("/auth/change-password", data);
  return response.data;
};

// Mood API
export const saveMood = async (data: { mood: string }) => {
  const response = await api.post("/moods/save", data);
  return response.data.data; // Return the inner data { entry }
};

export const getWeeklyTrends = async () => {
  const response = await api.get("/moods/trends");
  return response.data.data; // { mon: avg, ... }
};

export const getPieData = async () => {
  const response = await api.get("/moods/pie");
  return response.data.data; // { negative: count, ... }
};

export const getPositiveDays = async () => {
  const response = await api.get("/moods/positive-days");
  return response.data.data; // { percentage, text }
};

export const getRecentMoods = async () => {
  const response = await api.get("/moods");
  return response.data.data; // Array of moods
};

// Insight API
export const getPatterns = async () => {
  const response = await api.get("/insights/patterns");
  return response.data.data; // { bestDays, ... }
};

export const getRecentInsights = async () => {
  const response = await api.get("/insights/recent");
  return response.data.data; // { positiveTrend, ... }
};

// Note API
export const getNotes = async () => {
  const response = await api.get("/notes");
  return response.data.data.notes; // Returns array of notes
};

export const createNote = async (data: { content: string }) => {
  const response = await api.post("/notes", data);
  return response.data.data; // { note }
};

export const getDailyPrompt = async () => {
  const response = await api.get("/notes/daily-prompt");
  return response.data.data; // { prompt }
};

export const getTodayCount = async () => {
  const response = await api.get("/notes/today-count");
  return response.data.data; // { count }
};

export const getTotalCount = async () => {
  const response = await api.get("/notes/total-count");
  return response.data.data; // { count }
};

export const getStreak = async () => {
  const response = await api.get("/notes/streak");
  return response.data.data; // { streak }
};

export const getWeekProgress = async () => {
  const response = await api.get("/notes/week-progress");
  return response.data.data; // { progress }
};

// Combined API
export const saveMoodAndNote = async (data: {
  mood: string;
  content: string;
}) => {
  const response = await api.post("/notes/mood-and-note", data);
  return response.data.data; // { moodEntry, note }
};

export const getMoodsAndNotes = async (limit: number = 10) => {
  const response = await api.get(`/notes/moods-note?limit=${limit}`);
  return response.data.data; // { moods, notes }
};

// Profile API
export const editProfile = async (data: {
  name?: string;
  email?: string;
  password?: string;
}) => {
  const response = await api.put("/profile", data);
  return response.data.data; // { userData }
};
// Add this export to api.ts (after getWeekProgress or in the Note API section)

// api.ts (add this export after getWeekProgress or in the Note API section)
export const getTotalStreaks = async () => {
  const response = await api.get("/notes/total-streaks");
  return response.data.data; // { totalStreaks }
};
// Profile/Auth API (add after editProfile)
export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data.data; // { id, email, username }
};
// api.ts (add this export in the Mood API section, after getPositiveDays or similar)

export const getIndividualMoodCounts = async () => {
  const response = await api.get("/moods/mood-count");
  return response.data.data; // { ecstatic: count, happy: count, stressed: count, peaceful: count }
};
// api.ts (add this export in the Mood API section, after getIndividualMoodCounts)

export const getMoodNoteCounts = async () => {
  const response = await api.get("/moods/moodnotecount");
  return response.data.data; // { ecstatic: { moodCount, noteCount }, ... }
};
// api.ts (updated the existing getWeeklyTrends export to getWeeklyMoodCounts in the Mood API section)
// api.ts (add this export in the Mood API section, after getIndividualMoodCounts)

export const getWeeklyMoodCounts = async () => {
  const response = await api.get("/moods/mood-weekly");
  return response.data.data; // { mon: {ecstatic: count, happy: count, stressed: count, peaceful: count, total: count}, ... }
};

export const deleteAllNotesAndMoods = async () => {
  const response = await api.delete("/notes/notes-and-moods");
  return response.data; // oga test this thing jooorrrrrrr
};
// api.ts (add to Note API section)
export const getSharedNotes = async (token: any) => {
  const response = await api.get(`/notes/view/${token}`);
  return response.data.data; // { user, notes, moods }
};
// api.ts (add to Auth API section)
export const addUser = async (data: { email: string }) => {
  const response = await api.post("/auth/add-user", data);
  return response.data; // { statusCode, status, data: { ownerId, sharedEmail, viewToken, viewLink }, message }
};
