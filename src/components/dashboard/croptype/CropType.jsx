import React, { useEffect, useState } from "react";
import { LuNewspaper } from "react-icons/lu";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiPlus, FiEdit, FiTrash2 } from "react-icons/fi";
import { LuLoader } from "react-icons/lu";
import toast from "react-hot-toast";
import { userCropazeApi } from "../../../api/axios";
import FormModal from "../shared/FormModal";
import { useDispatch, useSelector } from "react-redux";
import { deleteState, fetchState } from "../../../redux/slice/StateSlice";
import DeleteConfirmation from "../shared/DeleteConfirmation";
import { deleteCrop, fetchCrop } from "../../../redux/slice/CropSlice";
import CropForm from "./CropForm";



export default function Crop() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [cropDelete, setCropDelete] = useState(null)
  const [isDeleteConfirm, setIsDeleteConfirm] = useState(false)
  const dispatch = useDispatch()
  const {crop,loading, error} = useSelector((state) =>  state.crop)

  // Stats
  const totalStates = crop.length;
//   const regionsCount = Array.from(new Set(state.map((s) => s.region))).length;
//   const sampleRegion = states[0]?.region || "—";

  useEffect(() => {
    dispatch(fetchCrop())
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  

  const handleModelOpen = (state = null) => {
    setEditing(state)
    setIsModalOpen(true)
  }

  const editCrop = (data) =>{
    setIsModalOpen(true)
    setEditing(data)
  }

  const confirmDelete = (data) => {
    setCropDelete(data)
    setIsDeleteConfirm(true)
  }

  const handleDeleteConfirmed = async (slug) => {
      try {
        
  const res = await dispatch(deleteCrop(slug)).unwrap()
        toast.success(res.message || "Crop deleted successfully");
  
        setIsDeleteConfirm(false);
        setCropDelete(null);
  
        dispatch(fetchCrop());
      } catch (error) {
        toast.error(error?.message || "Failed to delete state");
        console.error(error);
      }
    };
  
  

  return (
    <div className="bg-green-50 min-h-screen">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700 flex items-center gap-3">
            <span className="text-4xl">📍</span> Crop Management
          </h1>
          <p className="text-gray-600 pl-12">List of Crop used across the platform</p>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          <div className="bg-white border-l-4 border-green-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Total Crops</p>
              <p className="text-2xl font-bold text-green-700">{totalStates}</p>
            </div>
            <LuNewspaper className="h-8 w-8 text-green-600" />
          </div>

          {/* <div className="bg-white border-l-4 border-blue-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Regions</p>
              <p className="text-2xl font-bold text-blue-700">{regionsCount}</p>
            </div>
            <HiOutlineLocationMarker className="h-8 w-8 text-blue-600" />
          </div>

          <div className="bg-white border-l-4 border-yellow-500 rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-700">Sample Region</p>
              <p className="text-2xl font-bold text-yellow-700">{sampleRegion}</p>
            </div>
            <div className="h-8 w-8 text-yellow-600 flex items-center justify-center">🌾</div>
          </div> */}
        </div>

        {/* Table / List */}
        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Crop Directory</h2>
            <button
             
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <div className="flex items-center gap-2" onClick={() => handleModelOpen()}>
                <FiPlus /> Add Crop
              </div>
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <LuLoader className="animate-spin text-green-600" size={40} />
            </div>
          ) : crop && crop.length > 0 ? (
            <div className="overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">State Name</th>
                      
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-green-200">
                    {crop.map((s, i) => (
                      <tr key={s.id} className={`hover:bg-green-100 ${i % 2 === 0 ? "bg-green-50" : "bg-green-100/50"}`}>
                        
                      <td className="px-6 py-4 text-gray-700">{s.name}</td>
                        
                        <td className="px-6 py-4 flex space-x-4">
                          <button  className="text-green-600 hover:text-green-800" onClick={() => editCrop(s)}>
                            <FiEdit size={18} />
                          </button>
                          <button  className="text-red-600 hover:text-red-800" onClick={() =>  confirmDelete(s)}>
                            <FiTrash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="bg-white rounded-full p-6 mb-4 shadow-sm">
                <LuNewspaper className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No crop yet</h3>
              <p className="text-gray-600 mb-6 text-center">Add crop to manage them here.</p>
              <button
                onClick={handleModelOpen}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Add First crop
              </button>
            </div>
          )}
        </div>
      </div>

   <FormModal
             isOpen={isModalOpen}
             onClose={() => {
               setIsModalOpen(false);
               setEditing(null);
             }
   
             }
             title={editing ? "Update Crop" : "Add New Crop"}
           ><CropForm cropEdit={editing} setIsModalOpen={setIsModalOpen}/></FormModal> 

           <DeleteConfirmation
              isOpen={isDeleteConfirm}
              onClose={() => {setIsDeleteConfirm(false), setCropDelete(null)}}
              onConfirm={() => handleDeleteConfirmed(cropDelete.slug)}
              itemName={cropDelete?.name}
           />    
    </div>
  );
}
