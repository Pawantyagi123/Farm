import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  addRolePermission,
  fetchRolePermission,
  updateRolePermission,
} from "../../../redux/slice/rolePermissionSlice";
import MultiSelect from "../shared/MultiSelect";
import { fetchRole } from "../../../redux/slice/RoleSlice";
import { addPermission, fetchPermission, updatePermission } from "../../../redux/slice/adminPermissionSlice";

const routes = [
  { path: "/dashboard", Component: "Overview" },
  { path: "/farm", Component: "Farm" },
  { path: "/inventory", Component: "Inventory" },
  { path: "/workforce", Component: "WorkforceDetail" },
  { path: "/cctv", Component: "CCTVDetail" },
  { path: "/vendors", Component: "VendorsDetail" },
  { path: "/finance", Component: "FinanceDetail" },
  { path: "/attendance", Component: "AttendanceDetail" },
  { path: "/whatsapp", Component: "WhatsAppDetail" },
  { path: "/plots", Component: "Plot" },
  { path: "/tasks", Component: "Task" },
  {path: "/users", Component: "Users" },
  {path:"/assign-farm", Component: "Farm-Assign"},
  {path: "/assign-plot", Component: "Plot-Assign"},
        {path: "/country", Component: "Country" },
        { path: "/states", Component: "States"  },
        {  path: "/city", Component: "City" },
        { path: "/crop", Component: "Crop" },
        {  path: "/role", Component: "Role" },
];

export default function AdminPermissionForm({ permissionEdit, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.role || { role: [] });

  const [formData, setFormData] = useState({
    name: permissionEdit?.name || "",
    description: permissionEdit?.description || "",
    tag: permissionEdit?.tag || "",
    url: permissionEdit?.url || ""
  });

  // load roles from server
  useEffect(() => {
    dispatch(fetchRole());
  }, [dispatch]);

  // keep form in sync if permissionEdit changes
  useEffect(() => {
    setFormData({
      name: permissionEdit?.name || "",
    description: permissionEdit?.description || "",
    tag: permissionEdit?.tag || "",
    url: permissionEdit?.url || ""
    });
  }, [permissionEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"))

    const payload = {
        ...formData,
      slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),  
    };

    try {
      setLoading(true);
      let res;
      if (permissionEdit) {
        res = await dispatch(
          updatePermission({ data: payload, slug: permissionEdit?.slug })
        ).unwrap();
        toast.success(res?.message || "Permission updated successfully");
      } else {
        res = await dispatch(addPermission(payload)).unwrap();
        toast.success(res?.message || "Permission added successfully");
      }

      dispatch(fetchPermission());
      setLoading(false);
      setIsModalOpen(false);
    } catch (error) {
      setLoading(false);
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(error);
    }
  };

  // react-select options
  const routeOptions = routes.map((r) => ({
    label: r.Component || r.path, // r.Component is a string here
    value: r.path,
  }));

  return (
    <form className="space-y-4 p-8" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1  gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
         <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="add name"/>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Path <span className="text-red-500">*</span>
          </label>
         <select value={formData.url} name="url" onChange={handleChange} className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" >
          <option value="">select url</option>
          {
            routes.map((data, index)=> {
                return (
                    <option key={index} value={data?.path}>{data?.path}</option>
                )
            })
          }
         </select>
        </div>
        </div>
          <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
             Tag <span className="text-red-500">*</span>
          </label>
         <select value={formData.tag} name="tag" onChange={handleChange} className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" >
          <option value="" className="text-gray-400">select tag</option>
          {
            routes.map((data, index)=> {
                return (
                    <option key={index} value={data?.Component}>{data?.Component}</option>
                )
            })
          }
         </select>
        </div>

        <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
          </label>
          <textarea type="text" name="description" placeholder="description" value={formData.description} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"></textarea>
        </div>
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-6 py-2.5 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
        >
          {loading ? (
            <div className="flex items-center">
              <Loader className="animate-spin w-5 h-5 mr-2" />
              Saving...
            </div>
          ) : (
            "Save"
          )}
        </button>
      </div>
    </form>
  );
}
