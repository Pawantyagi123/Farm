import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";
import axios from "axios";
import { addAttendance, updateAttendence } from "../../../redux/slice/attendenceSlice";
import toast from "react-hot-toast";

export default function AttendanceForm({ selectedAttendance, onClose }) {
  const dispatch = useDispatch();
  const { employe } = useSelector((state) => state.employe);

  const [formData, setFormData] = useState(
    {
      employee_id: selectedAttendance?.employee_id || "",
      date: selectedAttendance?.date
        ? new Date(selectedAttendance.date).toISOString().slice(0, 10)
        : "",

      status: selectedAttendance?.status || "present",
      check_in: selectedAttendance?.check_in || "",
      check_out: selectedAttendance?.check_out || "",
      latitude: selectedAttendance?.latitude || 0,
      longitude: selectedAttendance?.longitude || 0,
    }
  );

  useEffect(() => {
    dispatch(fetchEmploye());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert date to ISO format (full date + time)
    const formattedDate = new Date(formData.date).toISOString();

    // Convert check_in and check_out to HH:mm:ss
    const formatTime = (timeString) => {
      if (!timeString) return "";
      const [hours, minutes] = timeString.split(":");
      return `${hours}:${minutes}:00`; // add seconds
    };

    const payload = {
      ...formData,
      user_id: user.user_id,
      date: formattedDate, // ✅ backend expects full ISO date
      check_in: formatTime(formData.check_in) || "00:00:00", // ✅ "13:30:00"
      check_out: formatTime(formData.check_out) || "00:00:00", // ✅ "18:45:00"
    };

    try {
      let res
      if (selectedAttendance) {
        res = await dispatch(updateAttendence({ data: payload, id: selectedAttendance?.id })).unwrap()
        toast.success(res?.message || "Attendence updated successfully");
      } else {
        res = await dispatch(addAttendance(payload)).unwrap()
        toast.success(res?.message || "Attendance added successfully");
      }
      onClose()
      dispatch(fetchEmploye())
    } catch (error) {
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(error);
    }
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 bg-white rounded-xl shadow-md"
    >

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2">



        {/* Employee Selection */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Employee
          </label>
          <select
            name="employee_id"
            value={formData.employee_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            required
          >
            <option value="">Select Employee</option>
            {employe?.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            required
          />
        </div>


        {/* Status */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          >
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="leave">Leave</option>
          </select>
        </div>


      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2">



        {/* Check In */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Check In</label>
          <input
            type="time"
            name="check_in"
            value={formData.check_in}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        {/* Check Out */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Check Out
          </label>
          <input
            type="time"
            name="check_out"
            value={formData.check_out}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-2">


      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Save Attendance
        </button>
      </div>
    </form>
  );
}
