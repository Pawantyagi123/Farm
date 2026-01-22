import { useEffect, useState } from "react";
import TaskForm from "./TaskForm";
import { FaEdit, FaClipboardList, FaUsers } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { LuLoader } from "react-icons/lu";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask, fetchTasks } from "../../../redux/slice/taskSlice";
import FormModal from "../shared/FormModal";
import DeleteConfirmation from "../shared/DeleteConfirmation";

export default function Task() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const dispatch = useDispatch();
  const { tasks, loading, error } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const confirmDelete = (task) => {
    setIsConfirmModalOpen(true);
    setTaskToDelete(task);
  };

  const handleDeleteConfirmed = async (id) => {
    try {
      console.log("Deleting task with slug:", id);
       await dispatch(deleteTask(id)).unwrap();
      toast.success( "Task deleted successfully");
      setIsConfirmModalOpen(false);
      setTaskToDelete(null);
    } catch (err) {
      const errorMessage =
        typeof err === "string" ? err : err?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(err);
    }
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // Calculate stats
  const totalTasks = tasks?.length || 0;
  const assignedWorkers = [...new Set(tasks?.map(t => t.assigned_to).filter(Boolean))].length || 0;
  const upcomingDeadlines = tasks?.filter(t => {
    if (!t.deadline) return false;
    const deadline = new Date(t.deadline);
    const today = new Date();
    const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 7;
  }).length || 0;

  return (
    <div className="bg-green-50 min-h-screen">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700 flex items-center gap-3">
            <span className="text-4xl">📋</span> Task Management
          </h1>
          <p className="text-gray-600 pl-12">
            Assign and track tasks for your workforce
          </p>
        </div>
      </div>

      <div className="px-6">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-white border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Tasks</p>
              <p className="text-2xl font-bold text-green-700">{totalTasks}</p>
            </div>
            <FaClipboardList className="h-8 w-8 text-green-600" />
          </div>

          <div className="bg-white border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Assigned Workers</p>
              <p className="text-2xl font-bold text-yellow-700">{assignedWorkers}</p>
            </div>
            <FaUsers className="h-8 w-8 text-yellow-600" />
          </div>

          <div className="bg-white border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Upcoming Deadlines</p>
              <p className="text-2xl font-bold text-blue-700">{upcomingDeadlines}</p>
            </div>
            <MdDateRange className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          {/* Table Header */}
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Task Directory</h2>
            <button
              onClick={() => {
                setIsModalOpen(true);
                setSelectedTask(null);
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              + Add Task
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <LuLoader className="animate-spin text-green-600" size={40} />
            </div>
          ) : tasks && tasks.length > 0 ? (
            <div className="overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Task Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Farm Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Plot
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Assigned To
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Priority
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Deadline
                      </th>
                        <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-green-200">
                    {tasks?.map((task, index) => (
                      <tr
                        key={index}
                        className={`hover:bg-green-100 ${index % 2 === 0 ? "bg-green-50" : "bg-green-100/50"
                          }`}
                      >
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {task.task_title || task.name}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {task.farm_name || task.farm_slug || "-"}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {task.plot_name || task.plot_slug || "-"}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {task.assigned_to || "-"}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${task.priority === "High"
                                ? "bg-red-100 text-red-700"
                                : task.priority === "Medium"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-green-100 text-green-700"
                              }`}
                          >
                            {task.priority || "Medium"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {task.deadline
                            ? new Date(task.deadline).toLocaleDateString("en-GB")
                            : "-"}
                        </td>
                          <td className="px-6 py-4 text-gray-700">
                          {task.status || "-"}
                        </td>
                        <td className="px-6 py-4 flex space-x-4">
                          <button
                            onClick={() => openEditModal(task)}
                            className="text-green-600 hover:text-green-800"
                          >
                            <FaEdit size={18} />
                          </button>
                          <button
                            onClick={() => confirmDelete(task)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <RiDeleteBin6Line size={18} />
                          </button>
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
                <FaClipboardList className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No tasks yet
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                Start assigning tasks to your workforce
              </p>
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setSelectedTask(null);
                }}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Assign First Task
              </button>
            </div>
          ) : null}
        </div>

       

        <FormModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTask(null);
          }}
          title={selectedTask ? "Edit Task" : "Add Task"}
        >
          <TaskForm
            selectedTask={selectedTask}
            setIsModalOpen={setIsModalOpen}
          />
        </FormModal>




        <DeleteConfirmation
          isOpen={isConfirmModalOpen}
          onClose={() => {
            setIsConfirmModalOpen(false);
            setTaskToDelete(null);
          }}
          onConfirm={() => handleDeleteConfirmed(taskToDelete?.id)}
          itemName={taskToDelete ? (taskToDelete?.title || taskToDelete?.name) : ""}
        />

      </div>
    </div>
  );
}