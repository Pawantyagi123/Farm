import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MultiSelect from "../shared/MultiSelect";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";
import toast from "react-hot-toast";
import { fetchPlot } from "../../../redux/slice/plotSlice";
import { addPlotAssign, updatePlotAssign } from "../../../redux/slice/plotAssignSlice";

export default function PlotAssignForm({ selectedPlotAssign, setIsModalOpen }) {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    plot_slug: selectedPlotAssign?.plot_slug || "",
    employees: selectedPlotAssign?.employees || [],
  });

  const dispatch = useDispatch();
  const { plot } = useSelector((state) => state.plot);
  const { employe } = useSelector((state) => state.employe);

  useEffect(() => {
    dispatch(fetchPlot());
    dispatch(fetchEmploye());
  }, [dispatch]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const formateEmploye = employe.map((item) => ({
    label: item.name,
    value: item.id,
  }));

  const validateForm = () => {
    const newErrors = {};
    if (!formData.plot_slug) newErrors.plot_slug = "Farm is required";
    if (!formData.employees.length)
      newErrors.employees = "At least one employee is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const payload = {
      ...formData,
      user_id: user?.user_id,
    };

    setLoading(true);
    try {
      let res;
      if (selectedPlotAssign) {
        res = await dispatch(
          updatePlotAssign({
            data: payload,
            id: selectedPlotAssign.plot_slug,
          })
        ).unwrap();
        toast.success(res?.message || "Data updated successfully");
      } else {
        res = await dispatch(addPlotAssign(payload)).unwrap();
        toast.success(res?.message || "Data added successfully");
      }

      setFormData({ plot_slug: "", employees: [] });
      setIsModalOpen(false);
    } catch (error) {
      setLoading(false);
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
    <form onSubmit={handleSubmit} className="mx-auto p-8 space-y-6">
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
        {/* Farm */}
        <div>
          <label className="font-medium text-gray-700">
            Choose Plot <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.plot_slug}
            onChange={(e) => handleChange("plot_slug", e.target.value)}
            className="w-full border p-2 rounded-lg"
          >
            <option value="">Select Plot</option>
            {plot.map((plot) => (
              <option key={plot.id} value={plot.slug}>
                {plot.name}
              </option>
            ))}
          </select>
          {errors.plot_slug && (
            <p className="text-red-500 text-xs">{errors.plot_slug}</p>
          )}
        </div>

        {/* Employees */}
        <div>
          <label className="font-medium text-gray-700">
            Add Employee <span className="text-red-500">*</span>
          </label>
          <MultiSelect
            isMulti
            type="employees"
            options={formateEmploye}
           value={formateEmploye.filter((item) =>
              formData.employees.includes(item.value)
            )}
             onChange={(field, selected) =>
              handleChange(
                field,
                selected ? selected.map((opt) => opt.value) : []
              )
            }
            touched={true}
          />
          {errors.employees && (
            <p className="text-red-500 text-xs">{errors.employees}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-5 py-1.5 bg-gray-200 rounded-lg"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-5 py-1.5 bg-green-600 text-white rounded-lg"
        >
          {loading ? "Please wait..." : selectedPlotAssign ? "Update Farm" : "Save Farm"}
        </button>
      </div>
    </form>
  );
}
