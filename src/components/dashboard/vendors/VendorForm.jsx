
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  addVendor,
  fetchVendor,
  updateVendor,
} from "../../../redux/slice/vendorSlice";
import { fetchFarms } from "../../../redux/slice/farmSlice";

const categories = [
  "Seeds & Plants",
  "Fertilizers",
  "Pesticides",
  "Equipment",
  "Feed",
  "Tools",
  "Services",
  "Others",
];

const ratingOptions = [
  { value: 1, label: "1 Star" },
  { value: 2, label: "2 Stars" },
  { value: 3, label: "3 Stars" },
  { value: 4, label: "4 Stars" },
  { value: 5, label: "5 Stars" },
];

export default function VendorForm({
  setIsVendorModelOpen,
  fetchData,
  editData,
}) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { farms } = useSelector((state) => state.farms);
  
  const [formData, setFormData] = useState({
    name: editData?.name || "",
    farm_slug: editData?.farm_slug || "",
    category: editData?.category || "",
    phone: editData?.phone || "",
    email: editData?.email || "",
    address: editData?.address || "",
    gst_or_pan: editData?.gst_or_pan || "",
    payment_terms: editData?.payment_terms || "",
    last_purchase_date: editData?.last_purchase_date
      ? editData.last_purchase_date.split("T")[0]
      : "",
    total_purchase_value: editData?.total_purchase_value || "",
    vendor_rating: editData?.vendor_rating || "",
    active_status: editData?.active_status || "Active",
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const payload = {
      ...formData,
      user_id: user?.user_id,
      slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),
      total_purchase_value: Number(formData.total_purchase_value) || 0,
      vendor_rating: Number(formData.vendor_rating) || 0,
      last_purchase_date: formData.last_purchase_date
        ? new Date(formData.last_purchase_date).toISOString()
        : null,
    };

    try {
      setLoading(true);
      let res;
      if (editData) {
        res = await dispatch(
          updateVendor({ vendordata: payload, slug: editData.slug })
        ).unwrap();
        toast.success(res?.message || "Vendor updated successfully");
      } else {
        res = await dispatch(addVendor(payload)).unwrap();
        toast.success(res?.message || "Vendor added successfully");
      }

      dispatch(fetchVendor());
      setIsVendorModelOpen(false);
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
    <>
      <form onSubmit={handleSubmit} className="space-y-3 mx-auto p-8">
        {/* First Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vendor Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Vendor name"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Linked farm</option>
              {farms.length > 0 ? (
                farms.map((farm, idx) => (
                  <option key={idx} value={farm.slug}>
                    {farm.name}
                  </option>
                ))
              ) : (
                <option disabled>Loading Farms...</option>
              )}
            </select>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Contact number"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Vendor address"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Fourth Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              GST/PAN
            </label>
            <input
              type="text"
              name="gst_or_pan"
              value={formData.gst_or_pan}
              onChange={handleChange}
              placeholder="GST or PAN number"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Terms
            </label>
            <input
              type="text"
              name="payment_terms"
              value={formData.payment_terms}
              onChange={handleChange}
              placeholder="e.g., 30 Days"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Fifth Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Purchase Date
            </label>
            <input
              type="date"
              name="last_purchase_date"
              value={formData.last_purchase_date}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Purchase Value (₹)
            </label>
            <input
              type="number"
              step="0.01"
              name="total_purchase_value"
              value={formData.total_purchase_value}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Sixth Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vendor Rating (1-5)
            </label>
            <select
              name="vendor_rating"
              value={formData.vendor_rating}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select rating</option>
              {ratingOptions.map((rating) => (
                <option key={rating.value} value={rating.value}>
                  {rating.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Active Status
            </label>
            <select
              name="active_status"
              value={formData.active_status}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => setIsVendorModelOpen(false)}
            disabled={loading}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 transition-colors shadow-lg"
          >
            {loading ? (
              <div className="flex items-center">
                <Loader2 className="animate-spin w-5 h-5 mr-2" />
                Saving...
              </div>
            ) : (
              "Save Vendor"
            )}
          </button>
        </div>
      </form>
    </>
  );
}