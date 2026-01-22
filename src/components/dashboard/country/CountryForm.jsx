import { Loader } from "lucide-react";
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { addCountry, fetchCountry, updateCountry } from "../../../redux/slice/CountrySlice";


export default function CountryForm ({countryEdit,  setIsModalOpen}) {
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
    const [formData, setFormData] = useState({
        name: countryEdit?.name || "",
        country_code: countryEdit?.country_code || ""
    })
    
     const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault()
        const payload = {
            ...formData,
            slug: formData?.name.trim().toLowerCase().replace(/\s+/g, "-"),
        }
        try {
            setLoading(true)
            let res;
            if(countryEdit){
                res = await dispatch(updateCountry({countrydata:payload, slug: countryEdit.slug})).unwrap();
                toast.success(res?.message || "Country updated successfully");
            }else{
                res = await dispatch(addCountry(payload)).unwrap();
                toast.success(res?.message || "Country added successfully");
            }
         

            dispatch(fetchCountry())
            setLoading(false)
            setIsModalOpen(false)
        } catch (error) {
            setLoading(false);
            const errorMessage =
                typeof error === "string"
                    ? error
                    : error?.message || "An error occurred";
            toast.error(errorMessage);
            console.error(error);
        }
    }


    return (
        <>
        <div className="space-y-4 p-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., India,uk"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    />
                </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Add Country code <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="country_code"
                        value={formData.country_code}
                        onChange={handleChange}
                        placeholder="e.g., +91"
                        className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                    />
                </div>
             </div>
              <div className="flex justify-between gap-3 pt-4">
                <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                >
                    Cancel
                </button>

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
                        "Save Country"
                    )}
                </button>
            </div>
        </div>
        </>
    )
}