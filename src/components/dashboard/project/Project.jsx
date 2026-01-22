import React, { useEffect, useState } from "react";
import { LuNewspaper } from "react-icons/lu";
import { FiPlus, FiEdit, FiTrash2 } from "react-icons/fi";
import { LuLoader } from "react-icons/lu";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import DeleteConfirmation from "../shared/DeleteConfirmation";
import FormModal from "../shared/FormModal";

import { deleteProject, fetchProject } from "../../../redux/slice/projectSlice";
import ProjectForm from "./ProjectForm";

export default function Project() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [permissionDelete, setPermissionDelete] = useState(null);
  const [isDeleteConfirm, setIsDeleteConfirm] = useState(false);

  const dispatch = useDispatch();
  const { project = [], loading, error } = useSelector((state) => state.project || {});

  useEffect(() => {
    dispatch(fetchProject());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  // Open modal for creating a new project
  const handleModelOpen = () => {
    setEditing(null);
    setIsModalOpen(true);
  };

  // Open modal for editing an existing project
  const editState = (data) => {
    setEditing(data);
    setIsModalOpen(true);
  };

  const confirmDelete = (data) => {
    setPermissionDelete(data);
    setIsDeleteConfirm(true);
  };

  const handleDeleteConfirmed = async (slug) => {
    try {
      const res = await dispatch(deleteProject(slug)).unwrap();
      toast.success(res?.message || "Deleted successfully");
       dispatch(fetchProject());
      setIsDeleteConfirm(false);
      setPermissionDelete(null);
    } catch (error) {
      toast.error(error?.message || "Failed to delete project");
      console.error("delete project error:", error);
    }
  };

  return (
    <div className="bg-green-50 min-h-screen">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm items-center">
        <div className="ml-8 flex-1">
          <h1 className="text-3xl font-extrabold text-green-700 flex items-center gap-3">
            <span className="text-4xl">📍</span> Project Management
          </h1>
          <p className="text-gray-600 pl-12">List of project used across the platform</p>
        </div>

       
      </div>

      <div className="px-6 py-6">
        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-100 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Project Directory</h2>
            <button
              onClick={handleModelOpen}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition inline-flex items-center gap-2"
            >
              <FiPlus /> Add Project
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <LuLoader className="animate-spin text-green-600" size={40} />
            </div>
          ) : project && project.length > 0 ? (
            <div className="overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">User-Name</th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Permission-name</th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">URL</th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Tag</th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-green-200">
                    {project.flatMap((s, projIndex) => {
                      const perms = Array.isArray(s.permissions) && s.permissions.length > 0 ? s.permissions : [null];

                      return perms.map((item, pIndex) => (
                        <tr
                          key={`${s.id}-${pIndex}`}
                          className={`hover:bg-green-100 ${projIndex % 2 === 0 ? "bg-green-50" : "bg-green-100/50"}`}
                        >
                          {pIndex === 0 ? (
                            <td className="px-6 py-4 font-medium text-gray-900" rowSpan={perms.length}>
                              {s.name}
                            </td>
                          ) : null}

                          <td className="px-6 py-4 font-medium text-gray-900">{item?.name ?? "-"}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{item?.url ?? "-"}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{item?.tag ?? "-"}</td>

                          {pIndex === 0 ? (
                            <td className="px-6 py-4 flex space-x-4" rowSpan={perms.length}>
                              <button className="text-green-600 hover:text-green-800" onClick={() => editState(s)}>
                                <FiEdit size={18} />
                              </button>
                              <button className="text-red-600 hover:text-red-800" onClick={() => confirmDelete(s)}>
                                <FiTrash2 size={18} />
                              </button>
                            </td>
                          ) : null}
                        </tr>
                      ));
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="bg-white rounded-full p-6 mb-4 shadow-sm">
                <LuNewspaper className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No permission yet</h3>
              <p className="text-gray-600 mb-6 text-center">Add permission to manage them here.</p>
              <button onClick={handleModelOpen} className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium">
                <span className="text-xl">+</span> Add First Permission
              </button>
            </div>
          )}
        </div>
      </div>

      <FormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        title={editing ? "Update Permission" : "Add New Permission"}
      >
        <ProjectForm permissionEdit={editing} setIsModalOpen={setIsModalOpen} />
      </FormModal>

      <DeleteConfirmation
        isOpen={isDeleteConfirm}
        onClose={() => {
          setIsDeleteConfirm(false);
          setPermissionDelete(null);
        }}
        onConfirm={() => handleDeleteConfirmed(permissionDelete?.slug)}
        itemName={permissionDelete?.name}
      />
    </div>
  );
}
