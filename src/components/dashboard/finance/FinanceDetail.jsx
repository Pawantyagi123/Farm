import React, { useEffect, useState } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  PieChart,
  Edit,
  Loader,
  X,
  Box,
} from "lucide-react";
import TransactionForm from "./TransactionForm";
import { useDispatch, useSelector } from "react-redux";
import { fetchFinance } from "../../../redux/slice/Finance";
import toast from "react-hot-toast";


const FormModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  if (title === "Confirm Delete") {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[95vh] flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-green-200 bg-green-700 rounded-t-xl flex-shrink-0">
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 bg-green-50">{children}</div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl lg:max-w-6xl max-h-[95vh] flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-green-200 bg-green-700 rounded-t-xl flex-shrink-0">
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 bg-green-50 overflow-y-auto">{children}</div>
        </div>
      </div>
    );
  }
};

export default function FinanceDetail() {
  const [isTransModalOpen, setIsTransModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const dispatch = useDispatch();
  const { finance, error, loading } = useSelector((state) => state.finance || {});

  // Convert to number safely (handles numeric strings, null, undefined)
  const toNumber = (v) => {
    const n = typeof v === "number" ? v : parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };

  // helper: normalize a transaction into "income" | "expense" | "other"
  const normalizeTxSide = (t) => {
    if (!t) return "other";
    const rawType = (t.type || t.transaction_type || "").toString().toLowerCase();
    const amount = toNumber(t.amount);

    if (["income", "credit", "cr", "in"].includes(rawType)) return "income";
    if (["expense", "debit", "dr", "out"].includes(rawType)) return "expense";

    // fallback: derive from amount sign
    if (amount > 0) return "income";
    if (amount < 0) return "expense";

    return "other";
  };

  // fetchTransactions: dispatch redux thunk and sync local state
  const fetchTransactions = async () => {
    try {
      await dispatch(fetchFinance());
    } catch (err) {
      console.error("fetchTransactions error:", err);
      toast.error("Failed to fetch transactions");
    }
  };

  // initial load
  useEffect(() => {
    fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // sync finance slice into local transactions array
  useEffect(() => {
    const list =
      Array.isArray(finance) ? finance : Array.isArray(finance?.data) ? finance.data : [];
    if (Array.isArray(list)) setTransactions(list);
  }, [finance]);

  // show errors from redux slice
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const confirmDelete = (transaction) => {
    setSelectedTransaction(transaction);
    setIsDeleteModalOpen(true);
  };

  const editTransaction = (data) => {
    try {
      setSelectedTransaction(data);
      setIsTransModalOpen(true);
    } catch (err) {
      console.error("editTransaction error:", err);
      toast.error("Unable to open edit modal");
    }
  };

  const addNewTransaction = () => {
    setSelectedTransaction(null);
    setIsTransModalOpen(true);
  };

 
 

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getAmountColor = (type) => {
    return type === "income" ? "text-green-600" : "text-red-600";
  };

  // derive txs robustly: prefer finance (array) else local transactions
  const txs = Array.isArray(finance)
    ? finance
    : Array.isArray(finance?.data)
    ? finance.data
    : Array.isArray(transactions)
    ? transactions
    : [];

  // compute totals from txs
  const totalRevenue = txs
    .filter((t) => normalizeTxSide(t) === "income")
    .reduce((sum, t) => sum + toNumber(t?.amount), 0);

  const totalExpenses = txs
    .filter((t) => normalizeTxSide(t) === "expense")
    .reduce((sum, t) => sum + toNumber(t?.amount), 0);

  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

  return (
    <div className="bg-green-50">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">🌱 Financial Management</h1>
          <p className="text-gray-600 pl-12">Track and manage your farm's finances</p>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-6">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Revenue</p>
              <p className="text-2xl font-bold text-green-700">₹{totalRevenue.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-600" />
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Expenses</p>
              <p className="text-2xl font-bold text-red-700">₹{totalExpenses.toLocaleString()}</p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-600" />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Net Profit</p>
              <p className="text-2xl font-bold text-blue-700">₹{netProfit.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Profit Margin</p>
              <p className="text-2xl font-bold text-purple-700">{profitMargin}%</p>
            </div>
            <PieChart className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
        <div className="p-4 border-b border-green-200 bg-green-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h2 className="text-lg lg:text-xl font-semibold text-gray-800">Recent Transactions</h2>
          <button
            onClick={addNewTransaction}
            className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            + Add Transaction
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center p-8">
            <Loader className="animate-spin text-green-600 w-8 h-8" />
          </div>
        ) : txs && txs.length > 0 ? (
          <div className="overflow-y-auto max-h-[300px]">
            <table className="w-full border-collapse bg-green-50">
              <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                <tr>
                  {[
                    "Date",
                    "Description",
                    "Farm",
                    "Plot",
                    "Inventory",
                    "Vendor",
                    "Category",
                    "Sub Category",
                    "Transaction Id",
                    "Transaction Type",
                    "Currency",
                    "Payment Mode",
                    "Amount",
                    "Quantity",
                    "Rate",
                    "unit",
                    "Tax",
                    "Status",
                    "Actions",
                  ].map((head, i) => (
                    <th
                      key={i}
                      className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-green-200">
                {txs.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-green-100 transition">
                    <td className="px-6 py-4 text-gray-900">
                      {transaction?.date ? new Date(transaction.date).toLocaleDateString("en-GB") : "--"}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.notes || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.farm_slug || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.plot_slug || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.linked_inventory_item || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.vendor || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.category || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.sub_category || "--"}</td>
                    <td className="px-6 py-4 font-medium text-gray-700">{transaction?.transaction_id || "--"}</td>
                    <td className="px-6 py-4 font-medium text-gray-700">{transaction?.transaction_type || transaction?.type || "--"}</td>
                    <td className="px-6 py-4 font-medium text-gray-700">{transaction?.currency || "₹"}</td>
                    <td className="px-6 py-4 font-medium text-gray-700">{transaction?.payment_mode || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">₹{toNumber(transaction?.amount).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-700">{toNumber(transaction?.quantity).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-700">{toNumber(transaction?.rate).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-700">{transaction?.unit || "--"}</td>
                    <td className="px-6 py-4 text-gray-700">{toNumber(transaction?.tax)}%</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(transaction?.status)}`}>
                        {transaction?.status || "unknown"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          className="text-green-600 hover:text-green-900"
                          onClick={() => editTransaction(transaction)}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="bg-white rounded-full p-6 mb-4 shadow-sm">
              <Box className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No transactions yet</h3>
            <p className="text-gray-600 mb-6 text-center">Start managing your income and expenses</p>
            <button
              onClick={addNewTransaction}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
            >
              <span className="text-xl">+</span> Add Your First Transaction
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <FormModal
        isOpen={isTransModalOpen}
        onClose={() => {
          setIsTransModalOpen(false);
          setSelectedTransaction(null);
        }}
        title={selectedTransaction ? "Edit Transaction" : "Add New Transaction"}
      >
        <TransactionForm
          selectedTransaction={selectedTransaction}
          setIsTransModalOpen={setIsTransModalOpen}
        
        />
      </FormModal>

      {/* Delete Modal */}
      <FormModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedTransaction(null);
        }}
        title="Confirm Delete"
      >
        <div className="p-6">
          <p className="mb-4">
            Are you sure you want to delete{" "}
            <span className="font-bold">{selectedTransaction?.notes || selectedTransaction?.transaction_id || "this transaction"}</span>?
          </p>
          <div className="flex justify-end space-x-4">
            <button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setSelectedTransaction(null);
              }}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Delete
            </button>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
