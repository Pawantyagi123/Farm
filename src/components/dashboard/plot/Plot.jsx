import React, { useEffect, useState } from "react";
import { Loader, X, Box, Edit, Trash2 } from "lucide-react";

import PlotForm from "./PlotForm";
import axios from "axios";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { deletePlot, fetchPlot } from "../../../redux/slice/plotSlice";
import { FaChartArea } from "react-icons/fa";
import { IoMdResize } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import toast from "react-hot-toast";
import DeleteConfirmation from "../shared/DeleteConfirmation";
import { agricoreCropazeApi } from "../../../api/axios";

export default function Plot() {
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [plotToDelete, setPlotToDelete] = useState(null);
  const [cropTypes, setCropTypes] = useState([]);
  const dispatch = useDispatch();

  // FIX 1: Add optional chaining and default values
  const { plot, loading, error } = useSelector((state) => state.plot);

  useEffect(() => {
    dispatch(fetchPlot());
  }, [dispatch]);

  // useEffect(() => {
  //   if (error) {
  //     toast.error(error);
  //   }
  // }, [error]);

  const handleOpenModal = (plot = null) => {
    setSelectedPlot(plot);
    setIsModalOpen(true);
  };

  const editModel = (plot) => {
    setIsModalOpen(true);
    setSelectedPlot(plot);
  };

  const handleDeleteClick = (plot) => {
    setPlotToDelete(plot);
    setIsConfirmModalOpen(true);
  };

  const handleDeleteConfirmed = async (slug) => {
    try {
      const res = await dispatch(deletePlot(slug)).unwrap();
      toast.success(res.message || "Plot deleted successfully");

      setIsConfirmModalOpen(false);
      setPlotToDelete(null);

      dispatch(fetchPlot());
    } catch (error) {
      toast.error(error?.message || "Failed to delete plot");
      console.error(error);
    }
  };

  const fetchCropTypes = async () => {
    try {
      const res = await agricoreCropazeApi.get("/crop-type");
      console.log("Crop Types Response:", res.data?.data?.results);
      // Expected: res.data = [{ name: "Wheat" }, { name: "Rice" }]
      const formatted = res?.data?.data?.results.map((item) => ({
        label: item?.name,
        value: item?.name.toLowerCase(),
      }));
      setCropTypes(formatted);
    } catch (error) {
      console.error("Error fetching crop types:", error);
    }
  };
  // const fetchCropTypes = async () => {
  //     const response = await axios.get("https://user.cropaze.com/api/plot")
  //     console.log(response, "plot")

  //   }

  useEffect(() => {
    fetchCropTypes();
  }, []);

  return (
    <div className="bg-green-50 ">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌾 Plot Management
          </h1>
          <p className="text-gray-600 pl-12">
            Track individual plots and crop details
          </p>
        </div>
      </div>

      <div className="px-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total plot</p>
              <p className="text-2xl font-bold text-green-700">
                {plot?.length || 0}
              </p>
            </div>
            <FaChartArea className="h-8 w-8 text-green-600" />
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total plot Size</p>
              <p className="text-2xl font-bold text-yellow-700">
                {Math.floor(
                  plot?.reduce(
                    (total, i) => total + Number(i.yield_per_acre || 0),
                    0
                  )
                )}
              </p>
            </div>
            <IoMdResize className="h-8 w-8 text-yellow-600" />
          </div>

          {/* <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Locations</p>
              <p className="text-2xl font-bold text-blue-700">

                {[...new Set(plot?.map((i) => i.plot))].filter(Boolean).length || 0}
              </p>
            </div>
            <FaMapLocationDot className="h-8 w-8 text-blue-600" />
          </div> */}
        </div>

        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Plot Directory
            </h2>
            <button
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Add New Item
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <Loader className="animate-spin text-green-600 w-8 h-8" />
            </div>
          ) : plot && plot.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="max-h-[300px] overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      {[
                        "Name",
                        "Farm",
                        "Crop Type",
                        "Crop Variety",
                        "Growing Date",
                        "Expected Harvest Date",
                        "Irrigation Schedule",
                        "Fertilizer Used",
                        "Total Expense",
                        "Yiled Per Acre",
                        "Action",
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
                    {plot?.map((item) => (
                      <tr key={item.id} className="hover:bg-green-100">
                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.farm_slug}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.crop_type}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.crop_variety}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {" "}
                          {item?.growing_date
                            ? new Date(item?.growing_date).toLocaleDateString(
                                "en-GB"
                              )
                            : "--"}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item?.expected_harvest_date
                            ? new Date(
                                item?.expected_harvest_date
                              ).toLocaleDateString("en-GB")
                            : "--"}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.irrigation_schedule}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {Array.isArray(item?.fertilizer_used)
                            ? item.fertilizer_used.join(", ")
                            : item?.fertilizer_used}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.total_expense}
                        </td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {item.yield_per_acre}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => editModel(item)}
                              className="text-green-600 hover:text-green-900 transition-colors p-1"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(item)}
                              className="text-red-600 hover:text-red-900 transition-colors p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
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
                <Box className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No plot yet
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                Start tracking your plots and crop details
              </p>
              <button
                onClick={() => handleOpenModal()}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Add Your First Plot
              </button>
            </div>
          ) : null}
        </div>

        <FormModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPlot(null);
          }}
          title={selectedPlot ? "Update Plot" : "Add New Plot"}
        >
          <PlotForm
            selectedPlot={selectedPlot}
            setIsModalOpen={setIsModalOpen}
            cropTypes={cropTypes}
            setCropTypes={setCropTypes}
          />
        </FormModal>

        {/* Delete Confirmation Modal */}

        <DeleteConfirmation
          isOpen={isConfirmModalOpen}
          onClose={() => {
            setIsConfirmModalOpen(false);
            setPlotToDelete(null);
          }}
          onConfirm={() => handleDeleteConfirmed(plotToDelete?.slug)}
          itemName={plotToDelete?.name}
        />
      </div>
    </div>
  );
}
