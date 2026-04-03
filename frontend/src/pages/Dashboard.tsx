import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Dashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => {
        setProjects(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">My Projects</h1>

      {projects.length === 0 && (
        <p className="text-gray-500">No projects yet.</p>
      )}

      <div className="grid gap-3 max-w-xl">
        {projects.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/editor/${p.id}`)}
            className="border rounded p-4 bg-white shadow cursor-pointer hover:bg-gray-100"
          >

            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-sm text-gray-500">
              {p.club} · {p.merchType}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
