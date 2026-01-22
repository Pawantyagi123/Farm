import React from "react";
import { FiCalendar, FiMapPin, FiFileText, FiDownload } from "react-icons/fi";

const rows = [
  {
    id: 1,
    location: "40.7128°, -74.0060°",
    size: "10.5 hectares",
    date: "15/01/2024",
    status: "completed",
    ndvi: 0.75,
    health: "healthy",
  },
  {
    id: 2,
    location: "40.7500°, -73.9857°",
    size: "8.2 hectares",
    date: "12/01/2024",
    status: "completed",
    ndvi: 0.62,
    health: "moderate",
  },
  {
    id: 3,
    location: "40.6892°, -74.0445°",
    size: "15 hectares",
    date: "10/01/2024",
    status: "completed",
    ndvi: 0.45,
    health: "attention",
  },
];

const StatusPill = ({ text }) => (
  <span className="inline-flex items-center rounded-full bg-green-700/90 px-3 py-1 text-xs font-semibold text-white">
    {text}
  </span>
);

const HealthPill = ({ text }) => {
  const style =
    text === "healthy"
      ? "bg-green-100 text-green-800"
      : text === "moderate"
      ? "bg-green-50 text-green-700 ring-1 ring-green-200"
      : "bg-red-500/90 text-white";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {text}
    </span>
  );
};

export default function AnalysisHistory() {
  const onView = (row) => {
    console.log("View report:", row);
  };
  const onDownload = (row) => {
    console.log("Download report:", row);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl rounded-2xl border bg-white shadow-sm">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="text-green-700">
              <FiCalendar size={24} />
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Analysis History
            </h2>
          </div>
          <p className="mt-1 text-gray-600">
            View and download reports from previous field analyses
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0">
              <thead>
                <tr className="text-left text-green-900">
                  {["Field Location", "Size", "Date", "Status", "NDVI", "Health", "Actions"].map((h) => (
                    <th key={h} className="px-6 py-4 text-sm font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={r.id} className="border-t">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-gray-800">
                        <FiMapPin className="text-green-700" />
                        <span>{r.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-gray-800">{r.size}</td>
                    <td className="px-6 py-5 text-gray-800">{r.date}</td>
                    <td className="px-6 py-5">
                      <StatusPill text={r.status} />
                    </td>
                    <td className="px-6 py-5 font-semibold text-gray-900">
                      {r.ndvi.toFixed(2)}
                    </td>
                    <td className="px-6 py-5">
                      <HealthPill text={r.health} />
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => onView(r)}
                          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
                        >
                          <FiFileText />
                          View
                        </button>
                        <button
                          onClick={() => onDownload(r)}
                          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
                        >
                          <FiDownload />
                          Report
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Row separators to match screenshot spacing */}
                {rows.map((_, i) =>
                  i < rows.length - 1 ? (
                    <tr key={`sep-${i}`}>
                      <td colSpan={7}>
                        <div className="mx-6 h-px bg-gray-200/80" />
                      </td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
