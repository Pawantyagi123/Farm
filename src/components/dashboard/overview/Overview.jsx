import {
  FaLeaf,
  FaUsers,
  FaDollarSign,
  FaBox,
  FaPlus,
  FaUserPlus,
  FaClipboardList,
} from "react-icons/fa";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { IoLocationOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchInventory } from "../../../redux/slice/inventorySlice";
import { fetchPlot } from "../../../redux/slice/plotSlice";
import { fetchOverview } from "../../../redux/slice/overviewSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { userCropazeApi } from "../../../api/axios";
import axios from "axios";
import FieldGuardianGEE from "../googlesearch/GoogleSearch";

// const data = [
//   { label: 'Crop Season Progress', value: 65 },
//   { label: 'Inventory Health', value: 82 },
//   { label: 'Financial Health', value: 78 }
// ];

defaults.maintainAspectRatio = false;
defaults.responsive = true;
defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font.size = 20;
defaults.plugins.title.color = "black";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Overview() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { data, error } = useSelector((state) => state.overview);
  const navigate = useNavigate();

  const api = axios.create({
    baseURL: "https://user.cropaze.com/api/",
    withCredentials: true, // set true only if using cookies/sessions
    headers: {
      Authorization: `Bearer ${JSON.stringify(localStorage.getItem("token"))}`,
      "Content-Type": "application/json",
    },
  });
  const fetchData = async () => {
    console.log("function called");
    const tokens = JSON.stringify(localStorage.getItem("token"));
    console.log(tokens);

    const res = api.get("/overview")
    console.log(res,"res")
    // console.log(response);
  };

  useEffect(() => {
    dispatch(fetchInventory())
    dispatch(fetchOverview());

    // fetchData();
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back,{" "}
            <span className="text-green-700">
              {user?.name ? user?.name?.toUpperCase() : ""} !
            </span>
          </h1>
          <p className="text-gray-500 text-sm">
            Here's what's happening on your farm today.
          </p>
        </div>
        <p className="text-sm text-gray-400 flex items-center space-x-2">
          {/* <span>Last updated: 22/08/2025</span> */}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            title: "Active Plots",
            value: data?.data?.active_plots,
            desc: "No plots added yet",
            icon: <FaLeaf />,
          },
          {
            title: "Inventory Items",
            value: data?.data?.inventory_items,
            desc: "Add your first items",
            icon: <FaBox />,
          },
          {
            title: "Team Members",
            value: data?.data?.team_members,
            desc: "Build your team",
            icon: <FaUsers />,
          },
          // { title: "Monthly Expenses", value: "$0", desc: "This month", icon: <FaDollarSign/> }
        ].map((item, i) => (
          <div
            key={i}
            className="border rounded-lg p-4 bg-white shadow-sm flex flex-col hover:scale-105 duration-500 group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{item.value || 0}</h2>
                <p className="text-gray-600 text-sm">{item.title}</p>
              </div>
              <span className="text-green-600 text-xl group-hover:animate-bounce">
                {item.icon}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Farm Overview + Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Farm Overview */}
        <div className="md:col-span-2 border rounded-lg p-4 bg-white">
          {/* <div className="w-full  h-[20rem] mx-auto  p-4">
            <Doughnut
              data={{
                labels: data.map((item) => item.label),
                datasets: [
                  {
                    label: "Count",
                    data: data.map((item) => item.value),
                    backgroundColor: ['#66BB6A', '#29B6F6', '#FF7043'],
                    hoverOffset: 10,
                    borderColor: "#fff",
                    borderWidth: 2,
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    labels: {
                      color: "#2F4F2F", // Dark green for legend text
                      font: { size: 14, weight: "bold" },
                    },
                  },
                  title: {
                    display: true,
                    text: "Farm Overview",
                    color: "#2E7D32",
                    font: { size: 18, weight: "bold" },
                  },
                },
              }}
            />
          </div> */}

          {/* No data placeholder */}
          <div className="flex flex-col items-center justify-center text-gray-400 mt-6">
            <IoLocationOutline className="text-3xl" />
            <p className="mt-2 text-sm">No data to display yet</p>
            <p className="text-xs">
              Start by adding your first plot to see insights here
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="border rounded-lg p-4 bg-white space-y-3">
          <h3 className="font-semibold">Quick Actions</h3>
          {[
            {
              text: "Add New Plot",
              icon: <FaPlus className="text-green-600" />,
              url: "/plots",
            },
            {
              text: "Manage Inventory",
              icon: <FaBox className="text-green-600" />,
              url: "/inventory",
            },
            {
              text: "Add Team Member",
              icon: <FaUserPlus className="text-green-600" />,
              url: "/workforce",
            },
            // { text: "Record Transaction", icon: <FaDollarSign className="text-green-600" /> }
          ].map((btn, i) => (
            <button
              key={i}
              className="flex items-center justify-between border rounded-lg px-3 py-2 w-full hover:bg-green-50"
              onClick={() => navigate(btn.url)}
            >
              <div className="flex items-center space-x-2">
                {btn.icon}
                <span>{btn.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Farm Alerts + Insights */}
      <div className="grid grid-cols-1 gap-4">
        {/* Farm Alerts */}
        {/* <div className="border rounded-lg p-4 bg-white space-y-2">
          <h3 className="font-semibold text-yellow-600 flex items-center space-x-2">
            ⚠️ <span>Farm Alerts</span>
          </h3>
          <div className="border border-yellow-200 bg-yellow-50 p-2 rounded text-sm">
            <p className="font-medium text-yellow-700">No inventory tracked</p>
            <p className="text-xs text-gray-500">
              Add your supplies to monitor stock levels
            </p>
          </div>
          <div className="border border-blue-200 bg-blue-50 p-2 rounded text-sm">
            <p className="font-medium text-blue-700">No plots added</p>
            <p className="text-xs text-gray-500">
              Start by adding your first field or plot
            </p>
          </div>
        </div> */}
        <FieldGuardianGEE/>
        {/* Farm Insights */}
        {/* <div className="border rounded-lg p-4 bg-white flex flex-col items-center justify-center text-gray-400">
          <h3 className="font-semibold mb-2 flex items-center space-x-2">
            📈 <span>Farm Insights</span>
          </h3>
          <p className="text-sm">AI insights coming soon</p>
          <p className="text-xs text-center">
            We'll analyze your farm data to provide personalized recommendations
          </p>
        </div> */}
      </div>
    </div>
  );
}
