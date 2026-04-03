import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import MerchCanvas from "../components/MerchCanvas";
import PromptBox from "../components/PromptBox";
import api from "../utils/api";

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [objects, setObjects] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Load project from backend
  useEffect(() => {
    if (!id) return;

    api.get(`/projects/${id}`).then((res) => {
      const canvasObjects = res.data.canvasData?.objects ?? [];
      setObjects(canvasObjects);
      setSelectedIndex(null);
      setLoading(false);
    });
  }, [id]);

  // 🔹 Save canvas to backend (manual edits)
  const handleCanvasChange = (updatedObjects: TextObject[]) => {
    setObjects(updatedObjects);

    api.put(`/projects/${id}/canvas`, {
      canvasData: {
        objects: updatedObjects,
      },
    });
  };

  // 🔹 AI generate → canvas
  const handleGenerate = async (prompt: string) => {
    if (!id) return;

    const res = await api.post("/generate", { prompt });

    setObjects(res.data.objects);
    setSelectedIndex(null);

    await api.put(`/projects/${id}/canvas`, {
      canvasData: {
        objects: res.data.objects,
      },
    });
  };

  if (loading) {
    return <div className="p-8">Loading editor...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-black p-8">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Merch Design Editor</h1>
          <button
            className="text-sm text-blue-600 hover:underline"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>

        <p className="text-gray-600">
          Editing project <span className="font-mono">{id}</span>
        </p>

        {/* 🔮 AI Prompt */}
        <PromptBox onGenerate={handleGenerate} />

        {/* 🎛️ Inspector Panel */}
        {selectedIndex !== null && objects[selectedIndex] && (
          <div className="flex gap-6 items-center bg-white p-3 rounded shadow">
            <label className="flex items-center gap-2">
              <span className="text-sm">Font size</span>
              <input
                type="range"
                min={50}
                max={600}
                value={objects[selectedIndex].fontSize}
                onChange={(e) => {
                  const updated = [...objects];
                  updated[selectedIndex] = {
                    ...updated[selectedIndex],
                    fontSize: Number(e.target.value),
                  };
                  handleCanvasChange(updated);
                }}
              />
            </label>

            <label className="flex items-center gap-2">
              <span className="text-sm">Color</span>
              <input
                type="color"
                value={objects[selectedIndex].color}
                onChange={(e) => {
                  const updated = [...objects];
                  updated[selectedIndex] = {
                    ...updated[selectedIndex],
                    color: e.target.value,
                  };
                  handleCanvasChange(updated);
                }}
              />
            </label>

            <button
              className="ml-auto text-red-600 hover:underline"
              onClick={() => {
                const updated = objects.filter((_, i) => i !== selectedIndex);
                handleCanvasChange(updated);
                setSelectedIndex(null);
              }}
            >
              Delete
            </button>
          </div>
        )}

        {/* 🎨 Canvas */}
        <MerchCanvas
          objects={objects}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
          onChange={handleCanvasChange}
        />
      </div>
    </div>
  );
}