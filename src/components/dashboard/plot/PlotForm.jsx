import React, { useState, useEffect } from "react";
import { Loader, X, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  addPlot,
  fetchPlot,
  updatePlot,
} from "../../../redux/slice/plotSlice";
import { fetchFarms } from "../../../redux/slice/farmSlice";
import MultiSelect from "../shared/MultiSelect";

const irrigation_schedule = ["daily", "weekly", "bi-weekly", "monthly"];
function toDateInputValue(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function PlotForm({ selectedPlot, setIsModalOpen, cropTypes, setCropTypes }) {
    const [loading, setLoading] = useState(false);
    const [fertilizerInput, setFertilizerInput] = useState("");
    const { farms } = useSelector((state) => state.farms);
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name:  "",
        farm_slug:  "",
        crop_type:  [],
        crop_variety:  "",
        growing_date:  "",
        expected_harvest_date:  "",
        irrigation_schedule:  "",
        fertilizer_used:  [],
        total_expense: "",
        yield_per_acre:  "",
    });

    useEffect(()=> {
        if(selectedPlot){
            setFormData({
                name: selectedPlot?.name || "",
        farm_slug: selectedPlot?.farm_slug || "",
        crop_type: selectedPlot?.crop_type || [],
        crop_variety: selectedPlot?.crop_variety || "",
        growing_date: toDateInputValue(selectedPlot?.growing_date) || toDateInputValue(new Date().toISOString()),
        expected_harvest_date: toDateInputValue(selectedPlot?.expected_harvest_date) || "",
        irrigation_schedule: selectedPlot?.irrigation_schedule || "",
        fertilizer_used: selectedPlot?.fertilizer_used || [],
        total_expense: selectedPlot?.total_expense || "",
        yield_per_acre: selectedPlot?.yield_per_acre || "",
            })
        }else{
            setFormData({
             name:  "",
        farm_slug:  "",
        crop_type:  [],
        crop_variety:  "",
        growing_date:  "",
        expected_harvest_date:  "",
        irrigation_schedule:  "",
        fertilizer_used:  [],
        total_expense: "",
        yield_per_acre:  "",
            })
        }
    },[])

    useEffect(() => {
        dispatch(fetchFarms());
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleChangeCropType = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    // Add fertilizer to the array
    const handleAddFertilizer = () => {
        if (fertilizerInput.trim() === "") return;

        setFormData((prev) => ({
            ...prev,
            fertilizer_used: [...prev.fertilizer_used, fertilizerInput.trim()],
        }));
        setFertilizerInput("");
    };

    // Remove fertilizer from the array
    const handleRemoveFertilizer = (indexToRemove) => {
        setFormData((prev) => ({
            ...prev,
            fertilizer_used: prev.fertilizer_used.filter((_, index) => index !== indexToRemove),
        }));
    };

    // Handle Enter key press
    const handleFertilizerKeyPress = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleAddFertilizer();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const payload = {
            ...formData,
            user_id: user?.user_id,
            slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),
            total_expense: Number(formData.total_expense),
            yield_per_acre: Number(formData.yield_per_acre),
            growing_date: formData.growing_date
                ? new Date(formData.growing_date).toISOString()
                : null,
            expected_harvest_date: formData.expected_harvest_date
                ? new Date(formData.expected_harvest_date).toISOString()
                : null,
        };

        try {
            setLoading(true);
            let res;
            if (selectedPlot) {
                res = await dispatch(
                    updatePlot({
                        plotdata: payload,
                        slug: selectedPlot.slug,
                    })
                ).unwrap();
                toast.success(res?.message || "Plot updated successfully");
            } else {
                res = await dispatch(addPlot(payload)).unwrap();
                toast.success(res?.message || "Plot added successfully");
            }
            dispatch(fetchPlot());
            setIsModalOpen(false);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            const errorMessage =
                typeof error === "string"
                    ? error
                    : error?.message || "An error occurred";
            toast.error(errorMessage);
            console.error(error);
        }
    };

    return (

        <div className="space-y-4 p-8">
            {/* First Row - Plot Name and Farm */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Plot Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Plot A1"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Farm <span className="text-red-500">*</span>
                    </label>
                    <select
                        name="farm_slug"
                        value={formData.farm_slug}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    >
                        <option value="">Farm name</option>
                        {farms.map((farm, idx) => (
                            <option key={idx} value={farm.slug}>
                                {farm.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Second Row - Crop Type and Crop Variety */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Crop Type <span className="text-red-500">*</span>
                    </label>
                    <MultiSelect
                        isMulti={false}
                        value={cropTypes.find((item) => item.value === formData.crop_type)}
                        onChange={(field, selected) => {
                            handleChangeCropType(field, selected ? selected.value : "");
                        }}
                        options={cropTypes}
                        type="crop_type"
                        touched={true}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Crop Variety
                    </label>
                    <input
                        type="text"
                        name="crop_variety"
                        value={formData.crop_variety}
                        onChange={handleChange}
                        placeholder="e.g., PBW-343"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Third Row - Growing Date and Expected Harvest Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Growing Date <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="date"
                        name="growing_date"
                        value={formData.growing_date}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expected Harvest Date <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="date"
                        name="expected_harvest_date"
                        value={formData.expected_harvest_date}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    />
                </div>
            </div>

            {/* Fourth Row - Irrigation Schedule and Fertilizer Used */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Irrigation Schedule
                    </label>
                    <select
                        name="irrigation_schedule"
                        value={formData.irrigation_schedule}
                        onChange={handleChange}
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                        <option value="">Select schedule</option>
                        {irrigation_schedule.map((schedule) => (
                            <option key={schedule} value={schedule}>
                                {schedule}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Yield per Acre (Expected)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        name="yield_per_acre"
                        value={formData.yield_per_acre}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                </div>

            </div>

            {/* Fifth Row - Total Expense and Yield per Acre */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Total Expense (₹)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        name="total_expense"
                        value={formData.total_expense}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Fertilizer Used
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={fertilizerInput}
                            onChange={(e) => setFertilizerInput(e.target.value)}
                            onKeyPress={handleFertilizerKeyPress}
                            placeholder="e.g., Urea, NPK"
                            className="flex-1 border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <button
                            type="button"
                            onClick={handleAddFertilizer}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors flex items-center gap-1"
                        >
                            <Plus className="w-4 h-4" />
                            Add
                        </button>
                    </div>

                    {/* Display fertilizer tags */}
                    {formData.fertilizer_used.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {formData.fertilizer_used.map((fertilizer, index) => (
                                <div
                                    key={index}
                                    className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium"
                                >
                                    <span>{fertilizer}</span>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveFertilizer(index)}
                                        className="hover:bg-green-200 rounded-full p-0.5 transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-start gap-3 pt-4">
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
                >
                    {loading ? (
                        <div className="flex items-center">
                            <Loader className="animate-spin w-5 h-5 mr-2" />
                            Saving...
                        </div>
                    ) : (
                        "Save Plot"
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                >
                    Cancel
                </button>
            </div>
        </div>

    );
}