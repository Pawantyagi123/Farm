import React, { useEffect, useState } from "react";
import { FiUsers, FiUserCheck, FiClock } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit, FaPlus } from "react-icons/fa";
import { LuLoader } from "react-icons/lu";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import AttendanceForm from "./AttendenceForm";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { deleteAttendence, fetchAttendance } from "../../../redux/slice/attendenceSlice";


export default function AttendanceDetail() {
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const {attendance, error,loading} = useSelector((state) =>  state.attendance)
  const dispatch  = useDispatch()

  

  useEffect(()=> {
   dispatch(fetchAttendance())
  },[])


  useEffect(() => {
  if (error) {
    toast.error(error);
  }
}, [error]);

  // ----- CRUD Handlers -----
  const confirmDelete = (record) => {
    setSelectedRecord(record);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirmed = async(id) => {
    try {
      const res = await dispatch(deleteAttendence(id)).unwrap()
       toast.success(res?.message || "Attendence deleted successfully");
        setIsDeleteModalOpen(false);
        dispatch(fetchAttendance())
    } catch (error) {
       const errorMessage =
      typeof error === "string"
        ? error
        : error?.message || "An error occurred";
    toast.error(errorMessage);
    }
  };

 
  const openEditForm = (record) => {
    setSelectedRecord(record);
    setIsFormModalOpen(true);
  };

  const openAddForm = () => {
    setSelectedRecord(null);
    setIsFormModalOpen(true);
  };

  return (
    <div className="bg-green-50  p-1">
      {/* Header */}
      <div className="flex bg-green-100 p-4 md:p-6 shadow-sm -mt-8 pt-8 md:pt-12 pb-2 justify-between">
        <div className="ml-4 md:ml-8">
          <h1 className="text-2xl md:text-3xl font-extrabold text-green-700">
            📊 Employee Attendance
          </h1>
          <p className="text-gray-600 text-sm md:text-base pl-8 md:pl-12">
            Manage and track daily attendance records
          </p>
        </div>
      </div>

      <div className="px-4 md:px-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 my-4 md:my-8">
          {[
            {
              label: "Total Records",
              value: attendance.length,
              icon: <FiUsers className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />,
              color: "from-blue-50 to-blue-100",
            },
            {
              label: "Present",
              value: attendance.filter((r) => r.status === "present").length,
              icon: (
                <FiUserCheck className="h-6 w-6 md:h-8 md:w-8 text-green-600" />
              ),
              color: "from-green-50 to-green-100",
            },
            {
              label: "Absent",
              value: attendance.filter((r) => r.status === "absent").length,
              icon: <FiClock className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
              color: "from-red-50 to-red-100",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${stat.color} rounded-xl shadow-md p-4 md:p-6 transform hover:scale-105 transition duration-300`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-gray-600">
                    {stat.label}
                  </p>
                  <p className="text-xl md:text-2xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Attendance Table */}
        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-3 md:p-4 border-b border-green-200 bg-green-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800">
              Attendance Records
            </h2>
             <button
          onClick={openAddForm}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-md flex items-center gap-2"
        >
          <FaPlus size={16} /> Add Attendance
        </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center p-6">
              <LuLoader className="animate-spin text-green-600" size={35} />
            </div>
          ) : (
            <div className="overflow-hidden">
              {/* Desktop Table */}
              <div className="block">
                <div className="max-h-96 overflow-y-auto">
                  <table className="w-full bg-green-50 border-collapse">
                    <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                      <tr>
                        {[
                          "Employee Name",
                          "Date",
                          "Status",
                          "Check In",
                          "Check Out",
                          "Actions",
                        ].map((head, i) => (
                          <th
                            key={i}
                            className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider"
                          >
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-green-200">
                      {attendance.map((record, index) => (
                        <tr
                          key={record.id}
                          className={`hover:bg-green-100 ${
                            index % 2 === 0 ? "bg-green-50" : "bg-green-100/50"
                          }`}
                        >
                          <td className="px-6 py-4">{record.employee_name}</td>
                          <td className="px-6 py-4">
                            {new Date(record.date).toLocaleDateString()}
                          </td>
                          <td
                            className={`px-6 py-4 font-medium ${
                              record.status === "present"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {record.status}
                          </td>
                          <td className="px-6 py-4">{record.check_in || "-"}</td>
                          <td className="px-6 py-4">{record.check_out || "-"}</td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => openEditForm(record)}
                                className="text-green-600 hover:text-green-900 transition"
                              >
                                <FaEdit size={18} />
                              </button>
                              <button
                                onClick={() => confirmDelete(record)}
                                className="text-red-600 hover:text-red-900 transition"
                              >
                                <RiDeleteBin6Line size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-96 max-h-[95vh] flex flex-col">
              <div className="flex justify-between items-center p-4 border-b border-green-200 bg-green-700 rounded-t-xl flex-shrink-0">
                <h2 className="text-xl font-semibold text-white">
                  Confirm Delete
                </h2>
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 bg-green-50 p-6">
                <p className="text-gray-700 mb-4">
                  Are you sure you want to delete attendance for{" "}
                  <strong>{selectedRecord?.employee_name}</strong>?
                </p>
                <div className="flex flex-col sm:flex-row justify-end gap-3">
                  <button
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="w-full sm:w-auto px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDeleteConfirmed(selectedRecord?.id)}
                    className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Form Modal */}
      <FormModal
        isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          title={selectedRecord ? "update Attendence" : "Add Attendence"}
      >
         <AttendanceForm
                  selectedAttendance={selectedRecord}
                  onClose={() => setIsFormModalOpen(false)}
                />
      </FormModal>
      </div>
    </div>
  );
}
