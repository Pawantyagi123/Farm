// ProjectForm.jsx (replace your current file with this)
import { Loader } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import MultiSelect from "../shared/MultiSelect";
import { fetchPermission } from "../../../redux/slice/adminPermissionSlice";
import { addProject, fetchProject, updateProject } from "../../../redux/slice/projectSlice";

export default function ProjectForm({ permissionEdit, setIsModalOpen }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { permission = [] } = useSelector((state) => state.permissions || {});

  // Build select options from permissions slice
  const routeOptions = useMemo(() => {
    return (permission || []).map((r) => ({
      label: r.name ?? r.slug ?? String(r.id ?? ""),
      value: r.slug ?? r.value ?? String(r.id ?? ""),
      _raw: r,
    }));
  }, [permission]);

  // Normalize incoming permissionEdit.permissions into an array of slug strings
  const initialPermSlugs = useMemo(() => {
    if (!permissionEdit?.permissions) return [];
    if (!Array.isArray(permissionEdit.permissions)) return [];
    return permissionEdit.permissions
      .map((p) => {
        if (!p) return "";
        if (typeof p === "string") return p;
        // permission object -> take slug (fallback to name or id)
        return String(p.slug ?? p.value ?? p.name ?? p.id ?? "").trim();
      })
      .filter(Boolean);
  }, [permissionEdit]);

  const [formData, setFormData] = useState({
    name: permissionEdit?.name || "",
    permissions: initialPermSlugs,
  });

  // keep form synced when editing target changes
  useEffect(() => {
    setFormData({
      name: permissionEdit?.name || "",
      permissions: initialPermSlugs,
    });
  }, [permissionEdit, initialPermSlugs]);

  // load permission options for the select
  useEffect(() => {
    dispatch(fetchPermission()).catch((e) => console.error("fetchPermission error:", e));
  }, [dispatch]);

  // Convert stored permission slugs into option objects for MultiSelect
  const selectValue = useMemo(() => {
    if (!Array.isArray(formData.permissions)) return [];
    return routeOptions.filter((opt) => formData.permissions.includes(opt.value));
  }, [formData.permissions, routeOptions]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name?.trim()) {
      toast.error("Name is required");
      return;
    }

    const payload = {
      ...formData,
      slug: formData.name.trim().toLowerCase().replace(/\s+/g, "-"),
      // ensure permissions are sent as array of slugs
      permissions: Array.isArray(formData.permissions) ? formData.permissions : [],
    };

    try {
      setLoading(true);
      let res;
      if (permissionEdit) {
        res = await dispatch(updateProject({ data: payload, slug: permissionEdit?.slug })).unwrap();
        toast.success(res?.message || "Project updated successfully");
      } else {
        res = await dispatch(addProject(payload)).unwrap();
        toast.success(res?.message || "Project added successfully");
      }

      await dispatch(fetchProject());
      setIsModalOpen(false);
    } catch (error) {
      const errorMessage = typeof error === "string" ? error : error?.message || error?.payload?.message || "An error occurred";
      toast.error(errorMessage);
      console.error("ProjectForm submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 p-8" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="add name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Permission path <span className="text-red-500">*</span>
          </label>

          <MultiSelect
            name="permissions"
            type="permissions"
            isMulti={true}
            options={routeOptions}
            value={selectValue}
            onChange={(type, selected) => {
              const values = selected ? selected.map((s) => s.value) : [];
              setFormData((prev) => ({ ...prev, [type]: values }));
            }}
            error={""}
            touched={true}
          />
        </div>
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <button
          type="button"
          onClick={() => setIsModalOpen(false)}
          className="px-6 py-2.5 bg-white text-gray-700 rounded-lg border"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center">
              <Loader className="animate-spin w-5 h-5 mr-2" />
              Saving...
            </div>
          ) : (
            "Save"
          )}
        </button>
      </div>

      {/* debug: comment out in production */}
      {/* <pre className="text-xs mt-4">{JSON.stringify({ permissionEdit, formData, selectValue, routeOptions }, null, 2)}</pre> */}
     
    </form>
  );
}
