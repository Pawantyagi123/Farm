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
import { fetchPermission } from "../../../redux/slice/adminPermissionSlice";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";

export default function PermissionForm({ permissionEdit, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.role || { role: [] });
  const {permission} = useSelector((state) => state.permissions)
  const [formData, setFormData] = useState({
    role_slug: permissionEdit?.role_slug || "",
    permissions: permissionEdit?.permissions || [],
  });

  // load roles from server
  useEffect(() => {
    dispatch(fetchRole());
    dispatch(fetchPermission())
  }, [dispatch]);

  // keep form in sync if permissionEdit changes
  useEffect(() => {
    setFormData({
      role_slug: permissionEdit?.role_slug || "",
      permissions: permissionEdit?.permissions || [],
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
    // simple validation
    if (!formData.role_slug) {
      toast.error("Please select a role");
      return;
    }
    if (!formData.permissions || formData.permissions.length === 0) {
      toast.error("Please select at least one route");
      return;
    }

    const payload = {
        user_id: user.user_id,
      role_slug: formData.role_slug,
      permissions: formData.permissions, // array of paths
    };

    try {
      setLoading(true);
      let res;
      if (permissionEdit) {
        res = await dispatch(
          updateRolePermission({ data: payload, id: permissionEdit.id })
        ).unwrap();
        toast.success(res?.message || "Permission updated successfully");
      } else {
        res = await dispatch(addRolePermission(payload)).unwrap();
        toast.success(res?.message || "Permission added successfully");
      }

      dispatch(fetchRolePermission());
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
  const routeOptions = permission.map((r) => ({
    label: r.name, // r.Component is a string here
    value: r.slug,
  }));

  return (
    <form className="space-y-4 p-8" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role <span className="text-red-500">*</span>
          </label>
          <select
            name="role_slug"
            value={formData.role_slug}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            onChange={handleChange}
          >
            <option value="">select role</option>
            {
              role.map((r) => (
                <option key={r.id} value={r.slug}>
                  {r.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Route permission <span className="text-red-500">*</span>
          </label>
          <MultiSelect
            name="permissions"
            type="permissions"
            isMulti={true}
            options={routeOptions}
            value={(formData.permissions || []).map((p) => ({
              label: p,
              value: p,
            }))}
            onChange={(type, selected) => {
              setFormData((prev) => ({
                ...prev,
                [type]: selected ? selected.map((s) => s.value) : [],
              }));
            }}
            error={""}
            touched={true}
          />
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
            "Save routes"
          )}
        </button>
      </div>
    </form>
  );
}
