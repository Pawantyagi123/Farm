import React, { useEffect, useState } from "react";
import { Loader, X, Box, Edit, Trash2 } from "lucide-react";

import FarmForm from "./FarmForm";
import axios from "axios";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { fetchFarms } from "../../../redux/slice/farmSlice";
import { FaChartArea } from "react-icons/fa";
import { IoMdResize } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import toast from "react-hot-toast";
import { agricoreCropazeApi, userCropazeApi } from "../../../api/axios";
import DeleteConfirmation from "../shared/DeleteConfirmation";

export default function Farm() {
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [farmToDelete, setFarmToDelete] = useState(null);
  const dispatch = useDispatch();
  const { farms, loading, error } = useSelector((state) => state.farms);

  useEffect(() => {
    dispatch(fetchFarms());
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);



  const handleOpenModal = (farm = null) => {
    setSelectedFarm(farm);
    setIsModalOpen(true);
  };

  const editModel = (farm) => {
    setIsModalOpen(true);
    setSelectedFarm(farm);
  };

  const handleDeleteClick = (farm) => {
    setFarmToDelete(farm);
    setIsConfirmModalOpen(true);
  };

  const handleDeleteConfirmed = async (slug) => {
    try {
      
      const res = await dispatch(dele)
      toast.success("Farm deleted successfully");

      setIsConfirmModalOpen(false);
      setFarmToDelete(null);

      // Refresh farms list
      dispatch(fetchFarms());
    } catch (error) {
      toast.error(error?.message || "Failed to delete farm");
      console.error(error);
    }
  };

  return (
    <div className="bg-green-50 ">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌾 Farm Management
          </h1>
          <p className="text-gray-600 pl-12">Track and manage your farms</p>
        </div>
      </div>

      <div className="px-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Farms</p>
              <p className="text-2xl font-bold text-green-700">
                {farms?.length || 0}
              </p>
            </div>
            <FaChartArea className="h-8 w-8 text-green-600" />
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Farm Size</p>
              <p className="text-2xl font-bold text-yellow-700">
                {farms?.reduce((total, f) => total + Number(f.farm_area || 0), 0)}
              </p>
            </div>
            <IoMdResize className="h-8 w-8 text-yellow-600" />
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Locations</p>
              <p className="text-2xl font-bold text-blue-700">
                {[...new Set(farms?.map((p) => p.city))].length || 0}
              </p>
            </div>
            <FaMapLocationDot className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Farms Directory</h2>
            <button
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Add New Farm
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <Loader className="animate-spin text-green-600 w-8 h-8" />
            </div>
          ) : farms && farms.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="max-h-[300px] overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      {[
                        "Name",
                        "State",
                        "City",
                        "Owner",
                        "Farm Area",
                        "Area Unit",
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
                    {farms?.map((farm) => (
                      <tr
                        key={farm.id}
                        className="hover:bg-green-100"
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{farm.name}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{farm.state}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{farm.city}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{farm.owner_name}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{farm.farm_area}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{farm.area_unit}</td>
                        {/* <td className="px-6 py-4 text-gray-700 whitespace-nowrap">
                          {Array.isArray(farm.crop_type) ? farm.crop_type.join(", ") : farm.crop_type}
                        </td> */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => editModel(farm)}
                              className="text-green-600 hover:text-green-900 transition-colors p-1"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            {/* <button
                              onClick={() => handleDeleteClick(farm)}
                              className="text-red-600 hover:text-red-900 transition-colors p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button> */}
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
                No farms yet
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                Get started by adding your first farm
              </p>
              <button
                onClick={() => handleOpenModal()}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Add Your First Farm

              </button>
            </div>
          ) : null}
        </div>

        {/* Farm Form Modal */}


        <FormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedFarm ? "Update Farm" : "Add New Farm"}
        >
          <FarmForm
            selectedFarm={selectedFarm}
            setIsModalOpen={setIsModalOpen}
            fetchFarms={fetchFarms}

          />
        </FormModal>


        {/* Delete Confirmation Modal */}


        <DeleteConfirmation
          isOpen={isConfirmModalOpen}
          onClose={() => {
            setIsConfirmModalOpen(false);
            setFarmToDelete(null);
          }}
          onConfirm={() => handleDeleteConfirmed(farmToDelete?.slug)}
          itemName={farmToDelete?.name}
        />

      </div>
    </div>
  );
}