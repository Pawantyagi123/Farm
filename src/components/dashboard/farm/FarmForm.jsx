import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { agricoreCropazeApi, userCropazeApi } from "../../../api/axios";
import axios from "axios";
import { addFarms, updateFarm } from "../../../redux/slice/farmSlice";
import MultiSelect from "../shared/MultiSelect";
import { fetchCity } from "../../../redux/slice/CitySlice";
import { fetchState } from "../../../redux/slice/StateSlice";
import { fetchCrop } from "../../../redux/slice/CropSlice";

const crops = [
    { id: 1, slug: "wheat", name: "Wheat" },
    { id: 2, slug: "rice", name: "Rice" },
    { id: 3, slug: "corn", name: "Corn" },
    { id: 4, slug: "cotton", name: "Cotton" }
  ];

  const areaUnits = [
    "square_meter",
    "hectare",
    "acre",
    "square_kilometer",
    "bigha",
    "katha",
    "guntha",
    "aankadam",
    "kanal",
    "marla",
    "cent",
  ];

  const soilTypes = [
    "Alluvial",
    "Black",
    "Red",
    "Laterite",
    "Desert",
    "Mountain"
  ];


  const waterSource = [
    { label: "Borewell", value: "borewell" },
    { label: "Canal", value: "canal" },
    { label: "River", value: "river" },
    { label: "Pond", value: "pond" },
    { label: "Rainwater", value: "rainwater" },
    { label: "Tank", value: "tank" },

  ]

  const irrigationTypes = [
    "Drip",
    "Sprinkler",
    "Surface",
    "Subsurface",
    "Manual"
  ];


export default function FarmForm({ selectedFarm, setIsModalOpen}) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [errors, setErrors] = useState({});
  const [filteredCities, setFilteredCities] = useState([]);
  const {city} = useSelector((state)=> state.city)
  const {state} = useSelector((state) =>  state.state)
  const {crop} = useSelector((state)=> state.crop)
  const [formData, setFormData] = useState({
    name: selectedFarm?.name || "",
    state: selectedFarm?.state || "",
    city: selectedFarm?.city || "",
    owner_name: selectedFarm?.owner_name || "",
    farm_area: selectedFarm?.farm_area || "",
    area_unit: selectedFarm?.area_unit || "acre",
    // crop_type: selectedFarm?.crop_type || [],
    soil_type: selectedFarm?.soil_type || "",
    irrigation_type: selectedFarm?.irrigation_type || "",
    water_source: selectedFarm?.water_source || [],
    last_crop_grown: selectedFarm?.last_crop_grown || [],
    latitude: selectedFarm?.latitude || 0,
    longitude: selectedFarm?.longitude || 0,
  });

  useEffect(()=>{
    dispatch(fetchState())
    dispatch(fetchCity())
    dispatch(fetchCrop())
  },[])

 
   const formateCrop = crop.map((item) => ({
        label: item?.name,
        value: item?.name.toLowerCase(),
      }));

  
 useEffect(() => {
    if (!formData.state) {
      setFilteredCities([]);
      return;
    }

    // find selected state by slug
    const selectedState = state.find((s) => s.slug === formData.state);

    if (selectedState) {
      const filtered = city.filter(
        (c) => c.state_id === selectedState.id
      );
      setFilteredCities(filtered);
    }
  }, [formData.state, state,city]);

  // Debounced City Change (Coordinates)
  useEffect(() => {
    if (!formData.city.trim()) return;

    const handler = setTimeout(async () => {
      try {
        const res = await axios.get(
          `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
            formData.city
          )}&key=a11410018e9447a1ba171005dfe57d93`
        );

        if (res.data.results.length > 0) {
          const { lat, lng } = res.data.results[0].geometry;
          setFormData((prev) => ({ ...prev, latitude: lat, longitude: lng }));
        }
      } catch (error) {
        console.error("Error fetching coordinates:", error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [formData.city]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: value?.toString().trim() ? undefined : prevErrors[field],
    }));
  };
  const handleChangeWaterSource = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: value?.toString().trim() ? undefined : prevErrors[field],
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const payload = {
      ...formData,
      user_id: user?.user_id,
      slug: formData.name.trim().toLowerCase().replace(/\s+/g, "-"),
    };
    setLoading(true);

    try {
      let res;
      if (selectedFarm) {
        res = await dispatch(
          updateFarm({ farmdata: payload, slug: selectedFarm.slug })
        ).unwrap();
        toast.success(res?.message || "Farm updated successfully");
      } else {
        res = await dispatch(addFarms(payload)).unwrap();
        toast.success(res?.message || "Farm added successfully");
      }


      setIsModalOpen(false);
      // dispatch(fetchFarms());

      setFormData({
        name: "",
        state: "",
        city: "",
        owner_name: "",
        farm_area: "",
        area_unit: "acre",
        // crop_type: [],
        soil_type: "",
        irrigation_type: "",
        water_source: "",
        last_crop_grown: "",
        latitude: 0,
        longitude: 0,
      });
    } catch (error) {
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "An error occurred";
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto p-8 space-y-6">
      {/* Row 1: Farm Name & Owner Name */}
      <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
        <div>
          <label className="mb-1 font-medium text-gray-700">
            Farm Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter farm name"
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 font-medium text-gray-700">
            Owner Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.owner_name}
            onChange={(e) => handleChange("owner_name", e.target.value)}
            placeholder="Enter owner name"
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
          {errors.owner_name && (
            <p className="text-red-500 text-xs mt-1">{errors.owner_name}</p>
          )}

        </div>
        <div>
          <label className="mb-1 font-medium text-gray-700">
            State <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.state}
            onChange={(e) => handleChange("state", e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            <option value="">Select state</option>
            {state.map((state) => (
              <option key={state.id} value={state.slug}>
                {state.name}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="text-red-500 text-xs mt-1">{errors.state}</p>
          )}
        </div>

      </div>

      {/* Row 2: State & City */}
      <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">


        <div>
          <label className="mb-1 font-medium text-gray-700">City</label>
          <select
            name="city"
            value={formData.city}
            onChange={(e) => handleChange("city", e.target.value)}
            disabled={!formData.state}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            <option value="">Select city</option>
            {filteredCities?.map((city) => (
              <>
              <option key={city.id} value={city.slug}>
                {city.name}
              </option>
              </>
            ))}
            
          </select>
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city}</p>
          )}
        </div>

        <div>
          <label className="mb-1 font-medium text-gray-700">
            Farm Width <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.farm_area}
            onChange={(e) => handleChange("farm_area", e.target.value)}
            placeholder="Enter width"
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
          {errors.farm_area && (
            <p className="text-red-500 text-xs mt-1">{errors.farm_area}</p>
          )}
        </div>

        <div>
          <label className="mb-1 font-medium text-gray-700">
            Area Unit <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.area_unit}
            onChange={(e) => handleChange("area_unit", e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            {areaUnits.map((unit) => (
              <option key={unit} value={unit}>
                {unit.charAt(0).toUpperCase() + unit.slice(1).replace("_", " ")}
              </option>
            ))}
          </select>
        </div>
      </div>



      {/* Row 3: Soil Type & Irrigation Type */}
      <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
        <div>
          <label className="mb-1 font-medium text-gray-700">
            Soil Type <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.soil_type}
            onChange={(e) => handleChange("soil_type", e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            <option value="">Select soil type</option>
            {soilTypes.map((soil) => (
              <option key={soil} value={soil.toLowerCase()}>
                {soil}
              </option>
            ))}
          </select>
          {errors.soil_type && (
            <p className="text-red-500 text-xs mt-1">{errors.soil_type}</p>
          )}
        </div>

        <div>
          <label className="mb-1 font-medium text-gray-700">
            Irrigation Type <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.irrigation_type}
            onChange={(e) => handleChange("irrigation_type", e.target.value)}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            <option value="">Select irrigation type</option>
            {irrigationTypes.map((type) => (
              <option key={type} value={type.toLowerCase()}>
                {type}
              </option>
            ))}
          </select>
          {errors.irrigation_type && (
            <p className="text-red-500 text-xs mt-1">{errors.irrigation_type}</p>
          )}
        </div>
        <div>
          <label className="mb-1 font-medium text-gray-700">
            Farm Coordinates
          </label>
          <input
            type="text"
            value={`${formData.latitude || 0}, ${formData.longitude || 0}`}
            placeholder="e.g., 30.7333, 76.7794"
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            readOnly
          />
        </div>

      </div>

      {/* Row 4: Water Source & Last Crop Grown */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
        <div>
          <label className="mb-1 font-medium text-gray-700">
            Last Crop Grown
          </label>
          {/* <MultiSelect
            value={cropTypes.filter((item) =>
              formData.last_crop_grown.includes(item.value)
            )}
            onChange={(field, selected) =>
              handleChange(
                field,
                selected.map((option) => option.value)
              )
            }

            options={cropTypes || []}
            type="last_crop_grown"
            error={errors?.last_crop_grown}
            touched={true}
          /> */}

          <MultiSelect
            isMulti={true} 
            value={
              formData.last_crop_grown && Array.isArray(formData.last_crop_grown)
                ? formateCrop.filter((item) =>
                  formData.last_crop_grown.includes(item.value)
                )
                : formateCrop.find((item) => item.value === formData.last_crop_grown)
            }
            onChange={(field, selected) => {
              if (Array.isArray(selected)) {
                // For multi-select
                handleChangeWaterSource(
                  field,
                  selected.map((option) => option.value)
                );
              } else {
                // For single select
                handleChangeWaterSource(field, selected ? selected.value : "");
              }
            }}
            options={formateCrop || []}
            type="last_crop_grown"
            // error={errors.last_crop_grown}
            touched={true}
          />

          {errors.crop_type && (
            <p className="text-red-500 text-xs mt-1">{errors.crop_type}</p>
          )}
        </div>
        <div>
          <label className="mb-1 font-medium text-gray-700">
            Water Source <span className="text-red-500">*</span>
          </label>

          <MultiSelect
            isMulti={true} 
            value={
              formData.water_source && Array.isArray(formData.water_source)
                ? waterSource.filter((item) =>
                  formData.water_source.includes(item.value)
                )
                : waterSource.find((item) => item.value === formData.water_source)
            }
            onChange={(field, selected) => {
              if (Array.isArray(selected)) {
                // For multi-select
                handleChangeWaterSource(
                  field,
                  selected.map((option) => option.value)
                );
              } else {
                // For single select
                handleChangeWaterSource(field, selected ? selected.value : "");
              }
            }}
            options={waterSource || []}
            type="water_source"
            // error={errors.water_source}
            touched={true}
          />

          {errors.water_source && (
            <p className="text-red-500 text-xs mt-1">{errors.water_source}</p>
          )}
        </div>

      </div>

      {/* Row 6: Farm Coordinates */}


      {/* Submit Buttons */}
      <div className="flex justify-end space-x-3 pt-1">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-5 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium text-sm"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="px-5 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="animate-spin h-4 w-4" />
              Please wait...
            </div>
          ) : selectedFarm ? (
            "Update Farm"
          ) : (
            "Save Farm"
          )}
        </button>
      </div>
    </div>
  );
}