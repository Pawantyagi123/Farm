


import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, fetchTasks, updateTask } from "../../../redux/slice/taskSlice";
import { fetchFarms } from "../../../redux/slice/farmSlice";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { agricoreCropazeApi, api } from "../../../api/axios";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";

const priorityLevels = [{
  id: 1,
  name: "Low"
}, {
  id: 2,
  name: "Medium"
}, {
  id: 3,
  name: "High"
}];

const status = [
  { value: "assigned", label: "Assigned" },
  {
    value: "in_progress", label: "In-Progress"
  },
  { value: "completed", label: "Completed" },
  { value: "overdue", label: "Overdue" }
]

export default function TaskForm({ selectedTask, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [errors, setErrors] = useState({});
  const [plots, setPlots] = useState([]);
  const [filteredPlots, setFilteredPlots] = useState([]);
  const [workers, setWorkers] = useState([]);
  const { farms } = useSelector((state) => state.farms);
  const { employe } = useSelector(
    (state) => state.employe
  );
  const [formData, setFormData] = useState({
    task_title: selectedTask?.task_title || selectedTask?.name || "",
    task_description: selectedTask?.task_description || "",
    farm_slug: selectedTask?.farm_slug || "",
    plot_slug: selectedTask?.plot_slug || "",
    assigned_to: selectedTask?.assigned_to || "",
    priority: selectedTask?.priority || 1,
    status: selectedTask?.status || "assigned",
    deadline: selectedTask?.deadline
      ? new Date(selectedTask.deadline).toISOString().split("T")[0]
      : "",
  });

  useEffect(() => {
    dispatch(fetchFarms());
    fetchPlots();
    dispatch(fetchEmploye())
  }, []);

  useEffect(() => {
    if (formData.farm_slug && plots.length > 0) {
      const filtered = plots.filter(
        (plot) => plot.farm_slug === formData.farm_slug
      );
      setFilteredPlots(filtered);
    } else {
      setFilteredPlots([]);
    }
  }, [formData.farm_slug, plots]);

  const fetchPlots = async () => {
    try {
      const res = await agricoreCropazeApi.get("/plot");
      setPlots(res.data?.data?.results || []);
    } catch (error) {
      console.error("Error fetching plots:", error);
    }
  };

  const fetchWorkers = async () => {
    try {
      // const res = await agricoreCropazeApi.get("/workers");
      // setWorkers(res.data?.data?.results || []);
      setWorkers([
        "Aarav Sharma",
        "Priya Verma",
        "Rohan Mehta",
        "Sneha Kapoor",
        "Vikram Singh",
        "Ananya Iyer",
      ]);
    } catch (error) {
      console.error("Error fetching workers:", error);
      setWorkers([
        "Aarav Sharma",
        "Priya Verma",
        "Rohan Mehta",
        "Sneha Kapoor",
        "Vikram Singh",
        "Ananya Iyer",
      ]);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };

      if (field === "farm_slug") {
        updated.plot_slug = "";
      }

      return updated;
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: value?.toString().trim() ? undefined : prevErrors[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const payload = {
      ...formData,
      user_id: user?.user_id,
      assigned_by: user?.name,
      slug: formData.task_title.trim().toLowerCase().replace(/\s+/g, "-"),
    };

    setLoading(true);

    try {
      let res;
      if (selectedTask) {
        res = await dispatch(
          updateTask({ taskdata: payload, id: selectedTask.id })
        ).unwrap();
        toast.success(res?.message || "Task updated successfully");
      } else {
        res = await dispatch(addTask(payload)).unwrap();
        toast.success(res?.message || "Task added successfully");
      }

      setIsModalOpen(false);
      dispatch(fetchTasks());
      setFormData({
        task_title: "",
        task_description: "",
        farm_slug: "",
        plot_slug: "",
        assigned_to: "",
        priority: "Medium",
        deadline: "",
      });
    } catch (error) {
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 mx-auto p-8">
      {/* Farm and Plot Selection */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3.5">
        {/* Farm Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Farm <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.farm_slug}
            onChange={(e) => handleChange("farm_slug", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            required
          >
            <option value="">Select farm</option>
            {farms?.map((farm, idx) => (
              <option key={idx} value={farm.slug}>
                {farm.name}
              </option>
            ))}
          </select>
          {errors.farm_slug && (
            <p className="text-red-500 text-xs mt-1">{errors.farm_slug}</p>
          )}
        </div>

        {/* Plot Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Plot (Optional)
          </label>
          <select
            value={formData.plot_slug}
            onChange={(e) => handleChange("plot_slug", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
          >
            <option value="">Select plot (optional)</option>
            {(formData.farm_slug ? filteredPlots : plots).map((plot) => (
              <option key={plot.slug} value={plot.slug}>
                {plot.name}
              </option>
            ))}
          </select>
          {errors.plot_slug && (
            <p className="text-red-500 text-xs mt-1">{errors.plot_slug}</p>
          )}
        </div>
      </div>

      {/* Assign To and Priority */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3.5">
        {/* Worker Assignment */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Assign To <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.assigned_to}
            onChange={(e) => handleChange("assigned_to", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            required
          >
            <option value="">Select worker</option>
            {employe.map((worker, id) => (
              <option key={worker.id} value={worker.name}>
                {worker.name}
              </option>
            ))}
          </select>
          {errors.assigned_to && (
            <p className="text-red-500 text-xs mt-1">{errors.assigned_to}</p>
          )}
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Priority <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            required
          >
            {/* {priorityLevels.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))} */}
            {priorityLevels.map((level) => (
              <option key={level.id} value={level.id}>
                {level.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Task Title */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3.5">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Task Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.task_title}
            placeholder="e.g., Spray pesticide in Plot 2"
            onChange={(e) => handleChange("task_title", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
            required
          />
          {errors.task_title && (
            <p className="text-red-500 text-xs mt-1">{errors.task_title}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1.5">
            Task Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
          >
            <option value="">Select Status</option>
            {status.map((item, index) => (
              <option key={index} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          {errors.plot_slug && (
            <p className="text-red-500 text-xs mt-1">{errors.plot_slug}</p>
          )}
        </div>

      </div>
      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1.5">
          Description
        </label>
        <textarea
          value={formData.task_description}
          placeholder="Task details..."
          onChange={(e) => handleChange("task_description", e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none resize-none transition-all"
        />
      </div>

      {/* Deadline */}
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1.5">
          Deadline
        </label>
        <input
          type="date"
          value={formData.deadline}
          placeholder="dd-mm-yyyy"
          onChange={(e) => handleChange("deadline", e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
        />
      </div>

      {/* Submit Buttons */}
      <div className="flex justify-end space-x-3 pt-1">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="animate-spin h-4 w-4" />
              Please wait...
            </div>
          ) : selectedTask ? (
            "Update Task"
          ) : (
            "Assign Task"
          )}
        </button>
      </div>
    </div>
  );
}