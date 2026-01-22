import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFarms } from "../../../redux/slice/farmSlice";
import MultiSelect from "../shared/MultiSelect";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";
import {
  addFarmAssign,
  updateFarmAssign,
} from "../../../redux/slice/farmAssignSlice";
import toast from "react-hot-toast";

export default function FarmAssignForm({ selectedFarmAssign, setIsModalOpen }) {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    farm_slug: selectedFarmAssign?.farm_slug || "",
    employees: selectedFarmAssign?.employees || [],
  });

  const dispatch = useDispatch();
  const { farms } = useSelector((state) => state.farms);
  const { employe } = useSelector((state) => state.employe);

  useEffect(() => {
    dispatch(fetchFarms());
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
    if (!formData.farm_slug) newErrors.farm_slug = "Farm is required";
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
      if (selectedFarmAssign) {
        res = await dispatch(
          updateFarmAssign({
            data: payload,
            slug: selectedFarmAssign.farm_slug,
          })
        ).unwrap();
        toast.success(res?.message || "Data updated successfully");
      } else {
        res = await dispatch(addFarmAssign(payload)).unwrap();
        toast.success(res?.message || "Data added successfully");
      }

      setFormData({ farm_slug: "", employees: [] });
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

  const handleChangeWaterSource = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: value?.toString().trim() ? undefined : prevErrors[field],
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto p-8 space-y-6">
      <div className="grid  grid-cols-1 gap-3">
        {/* Farm */}
        <div>
          <label className="font-medium text-gray-700">
            Select Farm <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.farm_slug}
            onChange={(e) => handleChange("farm_slug", e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Select Farm</option>
            {farms.map((farm) => (
              <option key={farm.id} value={farm.slug}>
                {farm.name}
              </option>
            ))}
          </select>
          {errors.farm_slug && (
            <p className="text-red-500 text-xs">{errors.farm_slug}</p>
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
            touched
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
          {loading
            ? "Please wait..."
            : selectedFarmAssign
            ? "Update Farm"
            : "Save Farm"}
        </button>
      </div>
    </form>
  );
}
