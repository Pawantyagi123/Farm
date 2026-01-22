import { BarChart3, CloudRain, Droplets, FileText, Thermometer, TrendingUp } from "lucide-react";
import { useState } from "react";
import { BiSolidCloudDownload } from "react-icons/bi";
import { FaCheckCircle, FaTint } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { HiOutlineDocumentText, HiOutlineShare } from "react-icons/hi";

const recommendations = [
  {
    icon: <FaTint className="text-yellow-500 text-lg" />,
    title: "Irrigation Adjustment",
    priority: "medium priority",
    priorityColor: "bg-green-100 text-green-800",
    message: "Soil moisture levels are below optimal range.",
    action: "Schedule irrigation for zones 3–7 within 5 days",
  },
  {
    icon: <FaCheckCircle className="text-green-500 text-lg" />,
    title: "Nutrient Monitoring",
    priority: "low priority",
    priorityColor: "bg-green-700 text-white",
    message: "NDVI indicates healthy vegetation growth.",
    action: "Continue current fertilization schedule",
  },
  {
    icon: <FaCheckCircle className="text-green-500 text-lg" />,
    title: "Pest Surveillance",
    priority: "low priority",
    priorityColor: "bg-green-700 text-white",
    message: "No pest stress indicators detected.",
    action: "Maintain regular field inspections",
  },
];

export default function Results (data) {
    const [activeTab, setActiveTab] = useState("metrics")

     const MetricCard = ({ icon: Icon, title, value, unit, status, description, historicalAvg, progress }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-500 ease-in-out">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-gray-600" />
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
      </div>
      <div className="flex items-end justify-between mb-3">
        <div className="text-3xl font-bold text-gray-900"> {Number(value)?.toFixed(2)}{unit}</div>
      {/* {data?.data?.health_status && (
  <span
    className={`px-3 py-1 rounded-full text-sm font-medium ${
      data?.data?.health_status === 'Healthy'
        ? 'bg-green-100 text-green-700'
        : data?.data?.health_status === 'Moderate'
        ? 'bg-yellow-100 text-yellow-700'
        : 'bg-red-100 text-red-700'
    }`}
  >
    {data?.data?.health_status} {data?.data?.health_status === 'Healthy' && '✓'}
  </span>
)} */}

      </div>
      {/* <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div 
          className={`h-2 rounded-full ${
            status === 'healthy' 
              ? 'bg-green-500' 
              : status === 'moderate'
              ? 'bg-yellow-500'
              : 'bg-red-500'
          }`}
          style={{ width: `${progress}%` }}
        ></div>
      </div> */}
      <div className="text-xs text-gray-500">
        <div>{description}</div>
       
      </div>
    </div>
  );
    return (
        <>
        <div className="space-y-6">
            <div className="grid grid-cols-1  gap-6">
              {/* Summary Card */}
              <div className="lg:col-span-2 bg-green-700 text-white rounded-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold">Field Analysis Summary</h2>
                </div>
                <p className="text-green-100 mb-6">
                  Comprehensive satellite data analysis for your agricultural field
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white bg-opacity-10 rounded-lg p-4">
                  <div>
                    <div className="text-green-200 text-xs font-medium mb-1">Field Health status</div>
                    <div className="font-semibold">{data?.data?.health_status}</div>
                  </div>
                  <div>
                    <div className="text-green-200 text-xs font-medium mb-1">Orbit Direction</div>
                    <div className="font-semibold">{data?.data?.orbit_direction}</div>
                  </div>
                  <div>
                    <div className="text-green-200 text-xs font-medium mb-1">Air Quality</div>
                    <div className="font-semibold">{data?.data?.air_quality}</div>
                  </div>
                  <div>
                    <div className="text-green-200 text-xs font-medium mb-1">Data Source</div>
                    <div className="font-semibold">{data?.data?.stelite}</div>
                  </div>
                </div>
              </div>

              {/* Health Score Card */}
              {/* <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="w-6 h-6 text-gray-700" />
                  <h3 className="text-xl font-bold text-gray-900">Field Health Score</h3>
                </div>
                <div className="text-center">
                  <div className="text-6xl font-bold text-green-600 mb-2">82</div>
                  <div className="text-gray-500 text-lg mb-4">/100</div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div className="bg-green-600 h-3 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                  <div className="text-green-700 font-semibold">{data?.data?.health_status}</div>
                </div>
              </div> */}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="border-b border-gray-200 px-6">
                <div className="flex gap-1 -mb-px">
                  <button onClick={() =>  setActiveTab("metrics")} className={`flex items-center w-full gap-2 px-6 py-3 justify-center font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'metrics'
                  ? 'text-green-700 border-b-2 border-green-700 bg-green-100'
                  : 'text-gray-500 hover:text-gray-700'
              }`}>
                    <TrendingUp className="w-5 h-5 inline mr-2" />
                    Metrics
                  </button>
                  {/* <button onClick={() =>  setActiveTab("insight")} className={`flex items-center w-full gap-2 px-6 py-3 justify-center font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'insight'
                  ? 'text-green-700 border-b-2 border-green-700 bg-green-100'
                  : 'text-gray-500 hover:text-gray-700'
              }`}>
                    <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Insights
                  </button> */}
                  {/* <button onClick={() =>  setActiveTab("visualize")} className="px-6 py-4 font-medium w-full text-gray-500 hover:text-gray-700">
                    <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Visualization
                  </button> */}
                  {/* <button onClick={() =>  setActiveTab("reports")} className={`flex items-center w-full gap-2 px-6 py-3 justify-center font-medium transition-colors rounded-md mx-auto ${
                activeTab === 'reports'
                  ? 'text-green-700 border-b-2 border-green-700 bg-green-100'
                  : 'text-gray-500 hover:text-gray-700'
              }`}>
                    <FileText className="w-5 h-5 inline mr-2" />
                    Reports
                  </button> */}
                </div>
              </div>

              {/* Metrics Grid */}
              {activeTab === "metrics" &&  <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* <MetricCard
                    icon={TrendingUp}
                    title="NDVI"
                    value="0.75"
                    unit=""
                    status="healthy"
                    description="Vegetation health index"
                    historicalAvg="0.68"
                    progress={75}
                  /> */}
                  <MetricCard
                    icon={Droplets}
                    title="Humidity"
                    value={data?.data?.humidity_percent}
                    unit="%"
                    
                    description="Soil water content"
                    historicalAvg="72%"
                    progress={65}
                  />
                  <MetricCard
                    icon={Thermometer}
                    title="Max-Temperature"
                    value={data?.data?.temp_max_C}
                    unit="°C"
                    
                    progress={data?.data?.temp_max_C}
                  />

                   <MetricCard
                    icon={Thermometer}
                    title="Min-Temperature"
                    value={data?.data?.temp_min_C}
                    unit="°C"
                    
                    progress={data?.data?.temp_min_C}
                  />

                  <MetricCard
                    icon={CloudRain}
                    title="Rainfall"
                    value={data?.data?.rainfall_mm}
                    unit="mm"
                    
                    // description="Monthly precipitation"
                    // historicalAvg="98mm"
                    // progress={data?.data?.rainfall_mm}
                  />

                   <MetricCard
                    icon={Thermometer}
                    title="No2 level"
                    value={data?.data?.no2_ug_m3}
                    // unit="°C"
                    // status={data?.data?.health_status}
                    progress={data?.data?.temp_min_C}
                  />
                </div>
              </div>}
             {
                activeTab === "insight" && <>
                  <div className="max-w-6xl mx-auto p-6 space-y-6">
      {recommendations.map((item, index) => (
        <div
          key={index}
          className="border rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-center border-b px-6 py-4">
            <div className="flex items-center gap-2">
              {item.icon}
              <h2 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h2>
            </div>
            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${item.priorityColor}`}
            >
              {item.priority}
            </span>
          </div>

          <div className="px-6 py-4 text-gray-700">{item.message}</div>

          <div className="bg-green-50 px-6 py-4 rounded-b-lg">
            <p className="font-semibold text-gray-800">Recommended Action:</p>
            <p className="text-green-700 mt-1">{item.action}</p>
          </div>
        </div>
      ))}
    </div>
                </>
             }

             {
              activeTab === "reports" && <>
              
                 <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Comprehensive Report */}
          <div className="rounded-xl border bg-white shadow-sm hover:shadow-md transition">
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-green-700">
                    <HiOutlineDocumentText size={28} />
                  </span>
                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
                    Comprehensive Report
                  </h2>
                </div>
              </div>

              <p className="mt-2 text-gray-600">
                Detailed analysis with recommendations and historical comparisons
              </p>

              <h3 className="mt-6 font-semibold text-gray-800">Includes:</h3>
              <ul className="mt-3 space-y-2 text-gray-700">
                {[
                  "Complete metric analysis",
                  "Actionable recommendations",
                  "Historical trend comparison",
                  "Risk assessment",
                  "High-resolution imagery",
                ].map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <hr className="my-6 border-gray-200" />

              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-3 rounded-lg bg-green-700 px-5 py-3 text-white font-medium shadow-[0_8px_28px_rgba(16,94,33,0.25)] hover:bg-green-800"
              >
                <FiDownload />
                Download PDF Report
              </button>
            </div>
          </div>

          {/* Quick Summary */}
          <div className="rounded-xl border bg-white shadow-sm hover:shadow-md transition">
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 flex items-center gap-3">
                  <span className="text-green-700">
                    <BiSolidCloudDownload size={26} />
                  </span>
                  Quick Summary
                </h2>
              </div>

              <p className="mt-2 text-gray-600">
                Executive summary for stakeholders
              </p>

              <h3 className="mt-6 font-semibold text-gray-800">Perfect for:</h3>
              <ul className="mt-3 space-y-2 text-gray-700">
                {[
                  "Management presentations",
                  "Insurance documentation",
                  "Compliance reporting",
                  "Quick decision making",
                ].map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <hr className="my-6 border-gray-200" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 font-medium text-gray-800 hover:bg-gray-50"
                >
                  <FiDownload />
                  CSV Data
                </button>

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 font-medium text-gray-800 hover:bg-gray-50"
                >
                  <HiOutlineShare />
                  Share Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Details */}
        <div className="rounded-xl border bg-white shadow-sm hover:shadow-md transition">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-green-200 text-green-700">
                {/* calendar-ish glyph */}
                <span className="text-sm font-semibold">🗓️</span>
              </span>
              Analysis Details
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Data Sources */}
              <div>
                <h3 className="font-semibold text-gray-800">Data Sources</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  {[
                    "Sentinel-2 (10m resolution)",
                    "Landsat 8 (30m resolution)",
                    "Weather station data",
                    "MODIS temperature data",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Processing Methods */}
              <div>
                <h3 className="font-semibold text-gray-800">Processing Methods</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  {[
                    "Cloud masking applied",
                    "Atmospheric correction",
                    "Multi-temporal analysis",
                    "Machine learning validation",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quality Metrics */}
              <div>
                <h3 className="font-semibold text-gray-800">Quality Metrics</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  {[
                    "Data quality: 95%",
                    "Cloud coverage: <5%",
                    "Accuracy: ±0.05 NDVI",
                    "Confidence: High",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
             }
            </div>
          </div>
        </>
    )
}