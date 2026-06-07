import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Api/axiosConfig";

function AdminUpsertComponent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    specialTag: "",
    price: "",
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      data.append("Name", formData.name);
      data.append("Description", formData.description);
      data.append("Category", formData.category);
      data.append("SpecialTag", formData.specialTag);
      data.append("Price", formData.price);
      data.append("File", file);

      await axiosInstance.post("/Components", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.errorMessage?.[0] || "Failed to create component";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black px-8 py-10">
      <div className="max-w-2xl mx-auto bg-gray-950 border border-cyan-500 rounded-lg p-8 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-8 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          ADD COMPONENT
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <input
            type="text"
            name="specialTag"
            placeholder="Special Tag"
            value={formData.specialTag}
            onChange={handleChange}
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <input
            type="number"
            step="0.01"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            required
            className="text-gray-400 file:bg-cyan-500 file:text-black file:border-0 file:px-4 file:py-2 file:rounded file:cursor-pointer file:font-bold"
          />

          {imagePreview && (
            <img
              src={imagePreview}
              alt="preview"
              className="h-40 object-contain border border-gray-700 rounded"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded transition duration-200 tracking-widest font-bold mt-2 disabled:opacity-50 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]"
          >
            {loading ? "CREATING..." : "CREATE COMPONENT"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminUpsertComponent;
