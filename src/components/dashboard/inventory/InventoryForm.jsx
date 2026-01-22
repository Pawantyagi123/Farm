import React, { useState, useEffect } from "react";
import { Loader, Calendar } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  addInventory,
  fetchInventory,
  updateInventory,
} from "../../../redux/slice/inventorySlice";
import { fetchFarms } from "../../../redux/slice/farmSlice";

const categories = [
  "Grocery",
  "Cooking Essentials",
  "Household",
  "Farm Equipment",
  "Seeds & Plants",
  "Fertilizers",
  "Pesticides",
  "Tools",
];

const unitTypes = [
  "Kg",
  "Litre",
  "Packet",
  "Piece",
  "Box",
  "Bag",
  "Bottle",
  "Can",
];

export default function InventoryForm({ selectedInventory, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const { farms } = useSelector((state) => state.farms);
  const dispatch = useDispatch();
     const [formData, setFormData] = useState({
       name: selectedInventory?.name || "",
      farm_slug: selectedInventory?.farm_slug || "",
      category: selectedInventory?.category || "",
    unit: selectedInventory?.unit || "",
    opening_stock: selectedInventory?.opening_stock || "",
    inward_quantity: selectedInventory?.inward_quantity || "",
    outward_quantity: selectedInventory?.outward_quantity || "",
    reorder_level: selectedInventory?.reorder_level || "",
    batch_no: selectedInventory?.batch_no || "",
   expiry_date: selectedInventory?.expiry_date
      ? selectedInventory?.expiry_date.split("T")[0] // format yyyy-mm-dd
      : "",
       quantity: selectedInventory?.quantity || 0,
    cost: selectedInventory?.cost || 0,

  });

   useEffect(() => {
    dispatch(fetchFarms());
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // console.log( value,"pppppppppppppppppppppppppppp");
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // update and add function
  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const payload = {
      ...formData,
      user_id: user?.user_id,
      slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),
      quantity: Number(formData.quantity),
      cost: Number(formData.cost),
      reorder_level: Number(formData.reorder_level),
      expiry_date: formData.expiry_date
        ? new Date(formData.expiry_date).toISOString()
        : null,
    };

    try {
      setLoading(true);
      let res;
      if (selectedInventory) {
        res = await dispatch(
          updateInventory({
            inventorydata: payload,
            slug: selectedInventory.slug,
          })
        ).unwrap();
        toast.success(res?.message || "Inventory updated successfully");
      } else {
        res = await dispatch(addInventory(payload)).unwrap();
        toast.success(res?.message || "Inventory added successfully");
      }
      dispatch(fetchInventory());
      setIsModalOpen(false);
      setLoading(false);
    } catch (error) {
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Inventory name"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Farms
            </label>
            <select
              name="farm_slug"
              value={formData.farm_slug}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select Farms</option>
              {farms.length > 0 ? (
                farms?.map((farm, idx) => (
                  <option key={idx} value={farm.slug}>
                    {farm.name}
                  </option>
                ))
              ) : (
                <option disabled>Loading Farms...</option>
              )}
            </select>
          </div>

            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>



        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">


             <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit
            </label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select Unit</option>
              {unitTypes.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
          
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Opening Stock <span className="text-red-500">*</span>
          </label>
          <input
          name="opening_stock"
            type="number"
            step="0.01"
            value={formData.opening_stock}
             onChange={handleChange}
            placeholder="0.01"
          className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
          />
        
        </div>

<div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Inward Quantity
          </label>
          <input
            type="number"
            step="0.01"
            name="inward_quantity"
            value={formData.inward_quantity}
             onChange={handleChange}
            placeholder="-0.01"
             className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
                  />
          
        </div>

        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
         
 <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Outward Quantity
          </label>
          <input
            name="outward_quantity"
            type="number"
            step="0.01"
            value={formData.outward_quantity}
           onChange={handleChange}
            placeholder="0.01"
            className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
               />
          
        </div>
     
     <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reorder Level
            </label>
            <input
              type="number"
              name="reorder_level"
              value={formData.reorder_level}
              onChange={handleChange}
              placeholder="Reorder level"
              className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>



          <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Batch No.
          </label>
          <input
            type="text"
            value={formData.batch_no}
            onChange={handleChange}            
            name="batch_no"
            placeholder="e.g., BATCH-2024-001"
            className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          
        </div>
        </div>

        {/* Expiry Date */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date
            </label>
            <div className="relative">
              <input
                type="date"
                name="expiry_date"
                value={formData.expiry_date}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 transition-colors shadow-lg"
          >
            {loading ? (
              <div className="flex items-center">
                <Loader className="animate-spin w-5 h-5 mr-2" />
                Saving...
              </div>
            ) : (
              "Save Inventory"
            )}
          </button>
        </div>
      </form>
    </>
  );
}
