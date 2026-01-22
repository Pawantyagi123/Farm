import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchFarmAssign } from "../../../redux/slice/farmAssignSlice"
import FarmAssignForm from "./FarmAssignForm";
import FormModal from "../shared/FormModal";
import toast from "react-hot-toast";
import { Box, Edit, Loader } from "lucide-react";
import { fetchEmploye } from "../../../redux/slice/EmployeSlice";

export default function FarmAssign () {
     const [selectedFarmAssign, setSelectedFarmAssign] = useState(null);
     const [isModalOpen, setIsModalOpen] = useState(false);
    const {farmAssigns, error, loading} = useSelector((state) =>  state.farmAssign)
    const { employe } = useSelector((state) => state.employe);
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(fetchFarmAssign())
        dispatch(fetchEmploye())
    },[])


    useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);
  
   const employeeMap = employe.reduce((acc, emp) => {
    acc[emp.id] = emp.name;
    return acc;
  }, {});

    const handleOpenModal = (farm = null) => {
    setSelectedFarmAssign(farm);
    setIsModalOpen(true);
  };

   const editModel = (farm) => {
    setIsModalOpen(true);
    setSelectedFarmAssign(farm);
  };

    return(
<>
       <div className="bg-green-50 ">
      {/* Header */}
      <div className="flex bg-green-100 p-6 shadow-sm">
        <div className="ml-8">
          <h1 className="text-3xl font-extrabold text-green-700">
            🌾 Farm Assign Management
          </h1>
          <p className="text-gray-600 pl-12">Assign Employees and manage your farms</p>
        </div>
      </div>

      <div className="px-6 mt-2">
        <div className="bg-green-50 rounded-xl shadow-md overflow-hidden border border-green-200">
          <div className="p-4 border-b border-green-200 bg-green-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Farms Assign Directory</h2>
            <button
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Assign Employe
            </button>
          </div>

          {loading ? (
            <div className="p-6 flex justify-center">
              <Loader className="animate-spin text-green-600 w-8 h-8" />
            </div>
          ) : farmAssigns && farmAssigns.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="max-h-[300px] overflow-y-auto">
                <table className="w-full bg-green-50 border-collapse">
                  <thead className="bg-green-200 text-green-900 sticky top-0 z-10">
                    <tr>
                      {[
                        "Farm",
                        "Employees",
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
                    {farmAssigns?.map((farm) => (
                      <tr
                        key={farm.id}
                        className="hover:bg-green-100"
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{farm.farm_slug}</td>
                        
                      <td className="px-6 py-4 text-gray-700 space-x-2">
                            {farm.employees?.map((id, i) => (
                              <span
                                key={i}
                                className="inline-block bg-green-200 text-green-800 text-xs px-2 py-1 rounded-md"
                              >
                                {employeeMap[id] || id}
                              </span>
                            ))}
                          </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => editModel(farm)}
                              className="text-green-600 hover:text-green-900 transition-colors p-1"
                              title="Edit"
                            >
                              <Edit className="w-5 h-5" />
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
                No data yet
              </h3>
              <p className="text-gray-600 mb-6 text-center">
                Get started by assign employee in farms
              </p>
              <button
                onClick={() => handleOpenModal()}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-medium"
              >
                <span className="text-xl">+</span> Assign your First Employe in Farm

              </button>
            </div>
          ) : null}
        </div>

        {/* Farm Form Modal */}

        <FormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedFarmAssign ? "Update Farm Assignment" : "Add New Farm Assignment"}
        >
          <FarmAssignForm
            selectedFarmAssign={selectedFarmAssign}
            setIsModalOpen={setIsModalOpen}
          />
        </FormModal>
      </div>
    </div>
</>
    )
}