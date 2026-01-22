import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchUsers, updateUser } from "../../../redux/slice/userSlice";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

export default function UserForm({ selectedUser, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: selectedUser?.name || "",
    email: selectedUser?.email || "",
    phone: selectedUser?.phone || "",
    is_active: selectedUser?.is_active ? "true" : "false",
    is_verified: selectedUser?.is_verified ? "true" : "false",
    is_admin: selectedUser?.is_admin ? "true" : "false",
    is_superadmin: selectedUser?.is_superadmin ? "true" : "false",
  });

  // Sync whenever selectedUser changes (important for edit modal)
  useEffect(() => {
    setFormData({
      name: selectedUser?.name || "",
      email: selectedUser?.email || "",
      phone: selectedUser?.phone || "",
      is_active: selectedUser?.is_active ? "true" : "false",
      is_verified: selectedUser?.is_verified ? "true" : "false",
      is_admin: selectedUser?.is_admin ? "true" : "false",
      is_superadmin: selectedUser?.is_superadmin ? "true" : "false",
    });
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    const payload = {
      is_admin: formData.is_admin,
      is_superadmin: formData.is_superadmin,
      is_verified: formData.is_verified,
    };
    e.preventDefault();
    setLoading(true);
    try {
      const res = await dispatch(
        updateUser({ data: payload, id: selectedUser.user_id })
      ).unwrap();
      toast.success(res.message || "user updated successfully");
      setLoading(false);
      setIsModalOpen(false);
      dispatch(fetchUsers());
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <>
      <form className="space-y-4 p-8" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              disabled
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="add name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              disabled
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="add name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              disabled
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="add name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Admin <span className="text-red-500">*</span>
            </label>
            <select
              name="is_admin"
              id=""
              value={formData.is_admin}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">select status</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Verified <span className="text-red-500">*</span>
            </label>
            <select
              name="is_verified"
              id=""
              value={formData.is_verified}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">select status</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Super Admin <span className="text-red-500">*</span>
            </label>
            <select
              name="is_superadmin"
              id=""
              value={formData.is_superadmin}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">select status</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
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
              "Save user"
            )}
          </button>
        </div>
      </form>
    </>
  );
}
