import React, { useEffect, useState } from "react";
import { Loader, X, Box, Edit, Trash2 } from "lucide-react";

import UserForm from "./UserForm";
import axios from "axios";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { FaChartArea } from "react-icons/fa";
import { IoMdResize } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import toast from "react-hot-toast";
import { agricoreCropazeApi, userCropazeApi } from "../../../api/axios";
import DeleteConfirmation from "../shared/DeleteConfirmation";
import { fetchUsers } from "../../../redux/slice/userSlice";

export default function User() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
const {user,loading, error} = useSelector((state)=> state.user)
  const dispatch = useDispatch();
 
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);



  const handleOpenModal = (User = null) => {
    setSelectedUser(User);
    setIsModalOpen(true);
  };

  const editModel = (User) => {
    setIsModalOpen(true);
    setSelectedUser(User);
  };

  return (
    <div className="bg-green-50 ">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌾 User Management
          </h1>
          <p className="text-gray-600 pl-12">Track and manage your Users</p>
        </div>
      </div>

      <div className="px-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Users</p>
              <p className="text-2xl font-bold text-green-700">
                {user.length || 0}
              </p>
            </div>
            <FaChartArea className="h-8 w-8 text-green-600" />
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Super Admin</p>
              <p className="text-2xl font-bold text-yellow-700">
                <p className="text-2xl font-bold text-blue-700">
  {user?.filter(u => u.is_superadmin).length || 0}
</p>

              </p>
            </div>
            <IoMdResize className="h-8 w-8 text-yellow-600" />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total admin</p>
              <p className="text-2xl font-bold text-blue-700">
  {user?.filter(u => u.is_admin).length || 0}
</p>

            </div>
            <FaMapLocationDot className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
         

          {loading ? (
            <div className="p-6 flex justify-center">
              <Loader className="animate-spin text-green-600 w-8 h-8" />
            </div>
          ) : user && user.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="max-h-[300px] overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      {[
                        "Name",
                        "Email",
                        "Phone",
                        "Active User",
                        "Verified",
                        "Admin",
                        "Super-Admin",
                        "Actions",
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
                    {user.map((User) => (
                      <tr
                        key={User.user_id}
                        className="hover:bg-green-100"
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{User.name}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.email}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.phone}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.is_active === true ? "Yes" : "No"}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.is_verified === true ? "Yes" : "No"}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.is_admin === true ? "Yes" : "No"}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{User.is_superadmin === true ? "Yes" : "No"}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => editModel(User)}
                              className="text-green-600 hover:text-green-900 transition-colors p-1"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            {/* <button
                              onClick={() => handleDeleteClick(User)}
                              className="text-red-600 hover:text-red-900 transition-colors p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button> */}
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
                No users yet
              </h3>
            </div>
          ) : null}
        </div>

        {/* User Form Modal */}


        <FormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedUser ? "Update User" : "Add New User"}
        >
          <UserForm
            selectedUser={selectedUser}
            setIsModalOpen={setIsModalOpen}
            fetchUsers={fetchUsers}
          />
        </FormModal>

      </div>
    </div>
  );
}