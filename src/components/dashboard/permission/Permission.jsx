import React, { useEffect, useState, useMemo } from "react";
import { LuNewspaper, LuLoader } from "react-icons/lu";
import { FiPlus, FiEdit, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";

import { useDispatch, useSelector } from "react-redux";
import { fetchRolePermission, deleteRolePermission } from "../../../redux/slice/rolePermissionSlice";

import FormModal from "../shared/FormModal";
import DeleteConfirmation from "../shared/DeleteConfirmation";
import PermissionForm from "./PermissionForm";

export default function Permission() {
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [permissionDelete, setPermissionDelete] = useState(null);
  const [isDeleteConfirm, setIsDeleteConfirm] = useState(false);

  /* ---------- Redux state ---------- */
  const { rolePermission, loading, error } = useSelector(
    (state) => state.rolePermission
  );

  const { user } = useSelector((state) => state.user);

  /* ---------- Fetch permissions ---------- */
  useEffect(() => {
    dispatch(fetchRolePermission());
  }, [dispatch]);

  /* ---------- Error handling ---------- */
  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  /* ---------- Create user lookup map (fast) ---------- */
  const userMap = useMemo(() => {
    if (!user || user.length === 0) return {};
    return user.reduce((acc, u) => {
      acc[u.user_id] = u.name; // change keys if API differs
      return acc;
    }, {});
  }, [user]);

  /* ---------- Helpers ---------- */
  const getUserName = (userId) => {
    return userMap[userId] || "Unknown User";
  };

  const handleModelOpen = (data = null) => {
    setEditing(data);
    setIsModalOpen(true);
  };

  const confirmDelete = (data) => {
    setPermissionDelete(data);
    setIsDeleteConfirm(true);
  };

  const handleDeleteConfirmed = async (slug) => {
    try {
      const res = await dispatch(deleteRolePermission(slug)).unwrap();
      toast.success(res?.message || "Permission deleted successfully");
      setIsDeleteConfirm(false);
      setPermissionDelete(null);
      dispatch(fetchRolePermission());
    } catch (err) {
      toast.error(err?.message || "Failed to delete permission");
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="bg-green-50 min-h-screen">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700 flex items-center gap-3">
            <span className="text-4xl">📍</span> Permission Management
          </h1>
          <p className="text-gray-600 pl-12">
            List of permission routes used across the platform
          </p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="bg-green-50 rounded-xl shadow-md border border-green-200">
          {/* Table header */}
          <div className="p-4 border-b bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Roles-Permission Directory
            </h2>

            <button
              onClick={() => handleModelOpen()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            >
              <FiPlus /> Add Permission
            </button>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="p-6 flex justify-center">
              <LuLoader className="animate-spin text-green-600" size={40} />
            </div>
          ) : rolePermission?.length > 0 ? (
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full border-collapse">
                <thead className="bg-green-200 sticky top-0 z-10">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold uppercase">
                      Created By
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold uppercase">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold uppercase">
                      Permissions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-green-200">
                  {rolePermission.map((item, index) => (
                    <tr
                      key={index}
                      className={`hover:bg-green-100 ${
                        index % 2 === 0 ? "bg-green-50" : "bg-green-100/50"
                      }`}
                    >
                      {/* ✅ User name from user_id */}
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {getUserName(item.user_id)}
                      </td>

                      <td className="px-6 py-4 font-medium text-gray-900">
                        {item.role_slug}
                      </td>

                      <td className="px-6 py-4 text-gray-700 space-x-2">
                        {item.permissions?.map((path, i) => (
                          <span
                            key={i}
                            className="inline-block bg-green-200 text-green-800 text-xs px-2 py-1 rounded-md"
                          >
                            {path}
                          </span>
                        ))}
                      </td>

                      <td className="px-6 py-4 flex space-x-4">
                        <button
                          className="text-green-600 hover:text-green-800"
                          onClick={() => handleModelOpen(item)}
                        >
                          <FiEdit size={18} />
                        </button>

                        <button
                          className="text-red-600 hover:text-red-800"
                          onClick={() => confirmDelete(item)}
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center py-16">
              <LuNewspaper className="h-10 w-10 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold">No permissions found</h3>
              <button
                onClick={() => handleModelOpen()}
                className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add First Permission
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <FormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        title={editing ? "Update Permission" : "Add New Permission"}
      >
        <PermissionForm
          permissionEdit={editing}
          setIsModalOpen={setIsModalOpen}
        />
      </FormModal>

      {/* Delete confirmation */}
      <DeleteConfirmation
        isOpen={isDeleteConfirm}
        onClose={() => {
          setIsDeleteConfirm(false);
          setPermissionDelete(null);
        }}
        onConfirm={() =>
          handleDeleteConfirmed(permissionDelete?.role_slug)
        }
        itemName={permissionDelete?.role_slug}
      />
    </div>
  );
}
