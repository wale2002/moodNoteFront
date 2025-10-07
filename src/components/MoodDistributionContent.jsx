// import React from "react";
// import PropTypes from "prop-types";
// import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

// // --- Data for Individual Moods Progress Bars ---
// const individualMoodsData = [
//   { name: "happy", percentage: 20, color: "#10b981" },
//   { name: "stressed", percentage: 20, color: "#ef4444" },
//   { name: "peaceful", percentage: 20, color: "#a78bfa" },
//   { name: "excited", percentage: 20, color: "#f59e0b" },
//   { name: "content", percentage: 20, color: "#4f46e5" },
// ];

// const MoodDistributionContent = ({ pieData }) => {
//   const moodCategoryData = [
//     {
//       name: "positive",
//       value: (pieData && pieData.positive) || 0,
//       color: "#10b981",
//     },
//     {
//       name: "neutral",
//       value: (pieData && pieData.neutral) || 0,
//       color: "#6b7280",
//     },
//     {
//       name: "negative",
//       value: (pieData && pieData.negative) || 0,
//       color: "#ef4444",
//     },
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
//       {/* Mood Categories (Donut Chart) Card */}
//       <div className="bg-white p-6 rounded-2xl border border-gray-200">
//         <h3 className="text-[14px] font-sans text-[#0A0A0A] mb-6">
//           Mood Categories
//         </h3>
//         <ResponsiveContainer width="100%" height={250}>
//           <PieChart>
//             <Pie
//               data={moodCategoryData}
//               cx="50%"
//               cy="50%"
//               innerRadius={50}
//               outerRadius={100}
//               paddingAngle={3}
//               dataKey="value"
//               startAngle={90}
//               endAngle={-270}
//             >
//               {moodCategoryData.map((entry, index) => (
//                 <Cell key={`cell-${index}`} fill={entry.color} />
//               ))}
//             </Pie>
//             <Legend
//               layout="horizontal"
//               verticalAlign="bottom"
//               align="center"
//               iconType="circle"
//               wrapperStyle={{ fontSize: "14px", marginTop: "12px" }}
//               formatter={(value) => (
//                 <span className="text-gray-700 text-sm">{value}</span>
//               )}
//             />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Individual Moods (Progress Bars) Card */}
//       <div className="bg-white p-6 rounded-2xl border border-gray-200">
//         <h3 className="text-[14px] font-sans text-[#0A0A0A] mb-6">
//           Individual Moods
//         </h3>
//         <div className="space-y-4">
//           {individualMoodsData.map((mood) => (
//             <div key={mood.name} className="flex items-center">
//               <span
//                 className="inline-block w-3 h-3 rounded-full mr-3"
//                 style={{ backgroundColor: mood.color }}
//               ></span>
//               <span className="text-gray-800 text-sm capitalize w-20">
//                 {mood.name}
//               </span>
//               <div className="flex-1 bg-gray-200 rounded-full h-2 mx-4">
//                 <div
//                   className="h-2 rounded-full"
//                   style={{
//                     width: `${mood.percentage}%`,
//                     backgroundColor: mood.color,
//                   }}
//                 ></div>
//               </div>
//               <span className="text-gray-800 text-sm font-medium w-10 text-right">
//                 {mood.percentage}%
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// MoodDistributionContent.propTypes = {
//   pieData: PropTypes.shape({
//     positive: PropTypes.number,
//     neutral: PropTypes.number,
//     negative: PropTypes.number,
//   }),
// };

// MoodDistributionContent.defaultProps = {
//   pieData: { positive: 0, neutral: 0, negative: 0 },
// };

// export default MoodDistributionContent;

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { getIndividualMoodCounts } from "../api"; // Adjust the import path as needed

// Mood colors mapping
const moodColors = {
  ecstatic: "#f59e0b",
  happy: "#10b981",
  stressed: "#ef4444",
  peaceful: "#a78bfa",
};

// Initial data for Individual Moods Progress Bars
const initialIndividualMoodsData = Object.entries(moodColors).map(
  ([name, color]) => ({
    name,
    percentage: 0,
    color,
  })
);

const MoodDistributionContent = ({ pieData }) => {
  const [individualMoodsData, setIndividualMoodsData] = useState(
    initialIndividualMoodsData
  );

  useEffect(() => {
    const fetchIndividualMoods = async () => {
      try {
        const counts = await getIndividualMoodCounts();
        const total = Object.values(counts).reduce((a, b) => a + b, 0);
        const newData = Object.entries(counts).map(([name, count]) => ({
          name,
          percentage: total > 0 ? Math.round((count / total) * 100) : 0,
          color: moodColors[name],
        }));
        setIndividualMoodsData(newData);
      } catch (error) {
        console.error("Error fetching individual mood counts:", error);
      }
    };

    fetchIndividualMoods();
  }, []);

  const moodCategoryData = [
    {
      name: "positive",
      value: (pieData && pieData.positive) || 0,
      color: "#10b981",
    },
    {
      name: "neutral",
      value: (pieData && pieData.neutral) || 0,
      color: "#6b7280",
    },
    {
      name: "negative",
      value: (pieData && pieData.negative) || 0,
      color: "#ef4444",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* Mood Categories (Donut Chart) Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200">
        <h3 className="text-[14px] font-sans text-[#0A0A0A] mb-6">
          Mood Categories
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={moodCategoryData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {moodCategoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{ fontSize: "14px", marginTop: "12px" }}
              formatter={(value) => (
                <span className="text-gray-700 text-sm">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Individual Moods (Progress Bars) Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200">
        <h3 className="text-[14px] font-sans text-[#0A0A0A] mb-6">
          Individual Moods
        </h3>
        <div className="space-y-4">
          {individualMoodsData.map((mood) => (
            <div key={mood.name} className="flex items-center">
              <span
                className="inline-block w-3 h-3 rounded-full mr-3"
                style={{ backgroundColor: mood.color }}
              ></span>
              <span className="text-gray-800 text-sm capitalize w-20">
                {mood.name}
              </span>
              <div className="flex-1 bg-gray-200 rounded-full h-2 mx-4">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${mood.percentage}%`,
                    backgroundColor: mood.color,
                  }}
                ></div>
              </div>
              <span className="text-gray-800 text-sm font-medium w-10 text-right">
                {mood.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

MoodDistributionContent.propTypes = {
  pieData: PropTypes.shape({
    positive: PropTypes.number,
    neutral: PropTypes.number,
    negative: PropTypes.number,
  }),
};

MoodDistributionContent.defaultProps = {
  pieData: { positive: 0, neutral: 0, negative: 0 },
};

export default MoodDistributionContent;
