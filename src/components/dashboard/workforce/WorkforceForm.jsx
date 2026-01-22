
import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Loader } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmploye,
  fetchEmploye,
  updateEmploye,
} from "../../../redux/slice/EmployeSlice";
import { fetchFarms } from "../../../redux/slice/farmSlice";
import { fetchRole } from "../../../redux/slice/RoleSlice";

const employeeTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Seasonal",
  "Daily Wage",
];

const attendanceStatuses = [
  {value: "present", label: "Present"},
  {value: "absent", label: "Absent"},
  {value:"half-day", label: "Half-day"}
];

export default function WorkforceForm({ selectedEmploye, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const { farms } = useSelector((state) => state.farms);
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const {role} = useSelector((state) => state.role)
  const [formData, setFormData] = useState({
    name: selectedEmploye?.name || "",
    farm_slug: selectedEmploye?.farm_slug || "",
    phone: selectedEmploye?.phone || "",
    email: selectedEmploye?.email || "",
    password: selectedEmploye?.password || "",
    role: selectedEmploye?.role || "",
    employee_type: selectedEmploye?.employee_type || "",
    wage: selectedEmploye?.wage || "",
    attendance_status: selectedEmploye?.attendance_status || "Present",
    tasks_assigned: selectedEmploye?.tasks_assigned || 0,
    tasks_completed: selectedEmploye?.tasks_completed || 0,
  });

  const togglePassword = () => {
  setShowPassword(prev => !prev);
};

  useEffect(() => {
    dispatch(fetchFarms());
     dispatch(fetchRole())
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // update and add function
  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const payload = {
      ...formData,
      user_id: user?.user_id,
      slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),
      wage: Number(formData.wage),
      tasks_assigned: Number(formData.tasks_assigned),
      tasks_completed: Number(formData.tasks_completed),
    };

    try {
      setLoading(true);
      let res;
      if (selectedEmploye) {
        res = await dispatch(
          updateEmploye({
            employedata: payload,
            id: selectedEmploye.id,
          })
        ).unwrap();
        toast.success(res?.message || "Employee updated successfully");
      } else {
        res = await dispatch(addEmploye(payload)).unwrap();
        toast.success(res?.message || "Employee added successfully");
      }
      dispatch(fetchEmploye());
      setIsModalOpen(false);
      setLoading(false);
    } catch (error) {
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-3 mx-auto p-8">
        {/* First Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Employee full name"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Farm <span className="text-red-500">*</span>
            </label>
            <select
              name="farm_slug"
              value={formData.farm_slug}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Assigned farm</option>
              {farms.length > 0 ? (
                farms?.map((farm, idx) => (
                  <option key={idx} value={farm.slug}>
                    {farm.name}
                  </option>
                ))
              ) : (
                <option disabled>Loading Farms...</option>
              )}
            </select>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              placeholder="Contact number"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

 <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
        
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee Type <span className="text-red-500">*</span>
            </label>
            <select
              name="employee_type"
              value={formData.employee_type}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select type</option>
              {employeeTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select role</option>
              {role.map((role) => (
                <option key={role.id} value={role.slug}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Fourth Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Attendance Status <span className="text-red-500">*</span>
            </label>
            <select
              name="attendance_status"
              value={formData.attendance_status}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >  <option value="">add attendance status</option>
              {attendanceStatuses.map((status, index) => (
                <option key={index} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div> */}
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              wage (₹/month) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="wage"
              value={formData.wage}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

             <div className="relative w-full">
               <label className="block text-sm font-medium text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    value={formData.password}
    onChange={handleChange}
    placeholder="Password"
    className="w-full border border-gray-300 p-3 pr-12 rounded-lg shadow-sm 
               focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
    required
  />

  <button
    type="button"
    onClick={togglePassword}
    className="absolute top-10 right-3 flex items-center text-gray-500 hover:text-gray-700"
    aria-label={showPassword ? "Hide password" : "Show password"}
  >
    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
  </button>
</div>
        </div>

        {/* Fifth Row */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tasks Assigned
            </label>
            <input
              type="number"
              name="tasks_assigned"
              value={formData.tasks_assigned}
              onChange={handleChange}
              placeholder="0"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tasks Completed
            </label>
            <input
              type="number"
              name="tasks_completed"
              value={formData.tasks_completed}
              onChange={handleChange}
              placeholder="0"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div> */}

        {/* Submit Button */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 transition-colors shadow-lg"
          >
            {loading ? (
              <div className="flex items-center">
                <Loader className="animate-spin w-5 h-5 mr-2" />
                Saving...
              </div>
            ) : (
              "Save Employee"
            )}
          </button>
        </div>
      </form>
    </>
  );
}