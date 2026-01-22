import React, { useEffect, useState } from "react";
import { Loader, X, Box, Edit, Trash2 } from "lucide-react";

import WorkforceForm from "./WorkforceForm";
import axios from "axios";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { deleteEmploye, fetchEmploye } from "../../../redux/slice/EmployeSlice";
import { FaChartArea } from "react-icons/fa";
import { IoMdResize } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import toast from "react-hot-toast";
import DeleteConfirmation from "../shared/DeleteConfirmation";

export default function WorkforceDetail() {
  const [selectedEmploye, setSelectedEmploye] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [employeToDelete, setEmployeToDelete] = useState(null);
  const dispatch = useDispatch();

  const { employe, loading, error } = useSelector(
    (state) => state.employe
  );

  useEffect(() => {
    dispatch(fetchEmploye());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleOpenModal = (employe = null) => {
    setSelectedEmploye(employe);
    setIsModalOpen(true);
  };

  const editModel = (employe) => {
    setIsModalOpen(true);
    setSelectedEmploye(employe);
  };

  const handleDeleteClick = (employe) => {
    setEmployeToDelete(employe);
    setIsConfirmModalOpen(true);
  };

  const handleDeleteConfirmed = async (id) => {
    try {
        const res = await dispatch(deleteEmploye(id)).unwrap()
toast.success(res?.message || "Employe deleted successfully");
      setIsConfirmModalOpen(false);
      setEmployeToDelete(null);

      dispatch(fetchEmploye());
    } catch (error) {
      toast.error(error?.message || "Failed to delete Employe");
      console.error(error);
    }
  };


  return (
    <div className="bg-green-50 ">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌾 Workforce Management
          </h1>
          <p className="text-gray-600 pl-12">Manage stock, purchases, and usage</p>
        </div>
      </div>

      <div className="px-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Employe</p>
              <p className="text-2xl font-bold text-green-700">
                {employe?.length || 0}
              </p>
            </div>
            <FaChartArea className="h-8 w-8 text-green-600" />
          </div>

          {/* <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total workforce Size</p>
              <p className="text-2xl font-bold text-yellow-700">
                
                {employe?.reduce((total, i) => total + Number(i.opening_stock || 0), 0)}
              </p>
            </div>
            <IoMdResize className="h-8 w-8 text-yellow-600" />
          </div> */}

          {/* <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Locations</p>
              <p className="text-2xl font-bold text-blue-700">
          
                {[...new Set(employe?.map((i) => i.employe))].filter(Boolean).length || 0}
              </p>
            </div>
            <FaMapLocationDot className="h-8 w-8 text-blue-600" />
          </div> */}
        </div>

        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Workforce Directory</h2>
            <button
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Add New Employee
            </button>
          </div>
          {loading ? (
            <div className="p-6 flex justify-center">
              <Loader className="animate-spin text-green-600 w-8 h-8" />
            </div>
            
          ) : employe && employe.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="max-h-[300px] overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      {[
                        "Name",
                        "Farm",
                        "Email",
                        "Phone",
                        "Role",
                        "Employee_type",
                        "Salary",
                        // "Attendance Status",
                        // "Tasks Assigned",
                        // "Tasks Completed",
                        "Actions"
                      ].map((head, i) => (
                        <th
                          key={i}
                          className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                        >
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-green-200">
                    {employe?.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-green-100"
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{item.name}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.farm_slug}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.email}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.phone}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.role}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.employee_type}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.wage}</td>
                        {/* <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.attendance_status}</td> */}
                        {/* <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.tasks_assigned}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.tasks_completed }</td> */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => editModel(item)}
                              className="text-green-600 hover:text-green-900 transition-colors p-1"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(item)}
                              className="text-red-600 hover:text-red-900 transition-colors p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : !isModalOpen ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="bg-white rounded-full p-6 mb-4 shadow-sm">
                <Box className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No employees yet
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                Start managing your workforce and employee records
              </p>
              <button
                onClick={() => handleOpenModal()}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Add Your First Employee
              </button>
            </div>
          ) : null}
        </div>

        
        <FormModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedEmploye(null);
          }

          }
          title={selectedEmploye ? "Update Employee" : "Add New Employee"}
        >
          <WorkforceForm
            selectedEmploye={selectedEmploye}
            setIsModalOpen={setIsModalOpen}
            fetchEmploye={() => dispatch(fetchEmploye())}
          />
        </FormModal>

        {/* Delete Confirmation Modal */}

        <DeleteConfirmation
          isOpen={isConfirmModalOpen}
          onClose={() => {
            setIsConfirmModalOpen(false);
            setEmployeToDelete(null);
          }}
          onConfirm={() => handleDeleteConfirmed(employeToDelete?.id)}
          itemName={employeToDelete?.name}
        />

      </div>
    </div>
  );
}