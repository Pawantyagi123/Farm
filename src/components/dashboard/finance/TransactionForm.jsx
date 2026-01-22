import React, { useState, useEffect } from 'react';
import { Loader, Calendar } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlot } from '../../../redux/slice/plotSlice';
import { fetchFarms } from '../../../redux/slice/farmSlice';
import { fetchInventory } from '../../../redux/slice/inventorySlice';
import { fetchVendor } from '../../../redux/slice/vendorSlice';
import { userCropazeApi } from '../../../api/axios';
import { addFinance, fetchFinance, updateFinance } from '../../../redux/slice/Finance';
import toast from 'react-hot-toast';

const transactionTypes = [
  'credit',
  'debit'
];

const transactionModes = [
  'cash',
  'bank',
  'upi',
];

const categories = [
  'Sales',
  'Purchase',
  'Salary',
  'Maintenance',
  'Utilities',
  'Equipment',
  'Seeds & Plants',
  'Fertilizers',
  'Pesticides',
  'Marketing',
  'Insurance',
  'Rent',
  'Transportation',
  'Others'
];

const currencyType = [
  "USD", "EUR", "GBP", "INR"
]

const units = ['Kg', 'Litre', 'Piece', 'Dozen', 'Ton', 'Other'];

const statusOptions = ['Completed', 'Pending', 'Failed'];

function toDateInputValue(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function TransactionForm({ selectedTransaction,setIsTransModalOpen }) {
  const [loading, setLoading] = useState(false);
 const dispatch = useDispatch();

  const { plot } = useSelector((state) => state.plot);
  const { farms } = useSelector((state) => state.farms);
   const { inventory} = useSelector((state) => state.inventory);
   const {vendor} = useSelector((state) =>  state.vendor)
   console.log(vendor,"vendor")
 const [formData, setFormData] = useState({
  date: "", // leave empty initially (will be set by effect)
  plot_slug: "",
  farm_slug: "",
  transaction_type: "",
  transaction_id: "",
  payment_mode: "",
  category: "",
  sub_category: "",
  vendor: "",
  quantity: 0,
  amount: 0,
  rate: 0,
  unit: "",
  tax: 0,
  status: "Completed",
  currency: "INR",
  notes: "",
  linked_inventory_item: ""
});

// sync selectedTransaction into form state (important for edit)
useEffect(() => {
  if (selectedTransaction) {
    setFormData({
      date: toDateInputValue(selectedTransaction.date) || toDateInputValue(new Date().toISOString()),
      plot_slug: selectedTransaction.plot_slug || "",
      farm_slug: selectedTransaction.farm_slug || "",
      transaction_type: selectedTransaction.transaction_type || "",
      transaction_id: selectedTransaction.transaction_id || "",
      payment_mode: selectedTransaction.payment_mode || "",
      category: selectedTransaction.category || "",
      sub_category: selectedTransaction.sub_category || "",
      vendor: selectedTransaction.vendor || "",
      quantity: selectedTransaction.quantity ?? 0,
      amount: selectedTransaction.amount ?? 0,
      rate: selectedTransaction.rate ?? 0,
      unit: selectedTransaction.unit || "",
      tax: selectedTransaction.tax ?? 0,
      status: selectedTransaction.status || "Completed",
      currency: selectedTransaction.currency || "INR",
      notes: selectedTransaction.notes || "",
      linked_inventory_item: selectedTransaction.linked_inventory_item || ""
    });
  } else {
    // when adding new - set default date to today (YYYY-MM-DD)
    setFormData({
       date: "", // leave empty initially (will be set by effect)
  plot_slug: "",
  farm_slug: "",
  transaction_type: "",
  transaction_id: "",
  payment_mode: "",
  category: "",
  sub_category: "",
  vendor: "",
  quantity: 0,
  amount: 0,
  rate: 0,
  unit: "",
  tax: 0,
  status: "Completed",
  currency: "INR",
  notes: "",
  linked_inventory_item: ""
    });
  }
}, [selectedTransaction]);

  useEffect(() => {
    dispatch(fetchPlot())
    dispatch(fetchFarms())
    dispatch(fetchInventory())
    dispatch(fetchVendor())
  },[])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     const user = JSON.parse(localStorage.getItem("user"));
     const token = localStorage.getItem("token")
  const userId = user?.user_id;
  const payload = {
  ...formData,
  user_id: user?.user_id,
  date: new Date().toISOString(), 
};

   try {
         setLoading(true);
         let res;
         if (selectedTransaction) {
           res = await dispatch(
             updateFinance({
               data: payload,
               id: selectedTransaction?.transaction_id,
             })
           ).unwrap();
           toast.success(res?.message || "Finance updated successfully");
         } else {
           res = await dispatch(addFinance(payload)).unwrap();
           toast.success(res?.message || "Finance added successfully");
         }
         dispatch(fetchFinance());
         setIsTransModalOpen(false);
         setLoading(false);
       } catch (error) {
         const errorMessage =
           typeof error === "string"
             ? error
             : error?.message || "An error occurred";
         toast.error(errorMessage);
         console.error(error);
         setLoading(false)
       }
  };

  return (
    <div className="p-4 sm:p-6 max-h-screen overflow-y-auto">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Row 1: Date & Farm */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date *</label>
            <div className="relative">
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm *</label>
            <select
              name="farm_slug"
              value={formData.farm_slug}
              onChange={handleChange}
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select Farm</option>
              {(farms || []).map((f) => (
                <option key={f.id ?? f.slug ?? f} value={f.slug ?? f}>
                  {f.name ?? f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Plot *</label>
            <select
              name="plot_slug"
              value={formData.plot_slug}
              onChange={handleChange}
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select Plot</option>
              {(plot || []).map((p) => (
                <option key={p.id ?? p.slug ?? p} value={p.slug ?? p}>
                  {p.name ?? p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Choose your Inventory</label>
            <select
              name="linked_inventory_item"
              value={formData.linked_inventory_item}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select inventory</option>
              {(inventory || []).map((it) => (
                <option key={it.id ?? it.slug ?? it} value={it.slug ?? it}>
                  {it.name ?? it}
                </option>
              ))}
            </select>
          </div>

          {/* other fields... simplified for brevity; keep same structure */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Choose your currency *</label>
            <select name="currency" value={formData.currency} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm">
              <option value="">Select Currency</option>
              {currencyType.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Transaction Type *</label>
            <select name="transaction_type" value={formData.transaction_type} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm">
              <option value="">Select type</option>
              {transactionTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Transaction Id</label>
            <input type="text" name="transaction_id" value={formData.transaction_id} onChange={handleChange} required placeholder="Enter Transaction id" className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Transaction Mode *</label>
            <select name="payment_mode" value={formData.payment_mode} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm">
              <option value="">Select mode</option>
              {transactionModes.map((mode) => <option key={mode} value={mode}>{mode}</option>)}
            </select>
          </div>

        </div>



        {/* Row 3: Category & Sub-category */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">



          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Sub-Category</label>
            <input
              type="text"
              name="sub_category"
              value={formData.sub_category}
              onChange={handleChange}
              placeholder="Specific item or task"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Vendor/Customer</label>
            <select
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
              
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select mode</option>
              {vendor.map(mode => (
                <option key={mode} value={mode.name}>{mode.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              step="1"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
            />
          </div>
        </div>




        {/* Row 6: Tax & Payment Reference */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Rate (₹/unit)</label>
            <input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Unit</label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              <option value="">Select unit</option>
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tax (%)</label>
            <input
              type="number"
              name="tax"
              value={formData.tax}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
              focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>


        </div>

        {/* Row 7: Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount</label>
            <input
              type="text"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Add total amount"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
                focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm bg-white"
            />
          </div>


          {/* Row 8: Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes"
              rows={1}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-md 
              focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 resize-none text-sm bg-white"
            />
          </div>

        </div>
        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-green-600 text-white rounded-md hover:bg-green-700 
              font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <Loader className="animate-spin w-4 h-4 mr-2" />
                {selectedTransaction ? 'Updating...' : 'Adding...'}
              </div>
            ) : (
              selectedTransaction ? 'Update Transaction' : 'Add Transaction'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}





