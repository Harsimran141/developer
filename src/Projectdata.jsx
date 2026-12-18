import { useParams, useNavigate } from "react-router";
import ProjectsData from "./ProjectsData";
function Projectdata() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = ProjectsData.find((item) => item.id === projectId);
  if (project === undefined) {
    return <h2>Project Not found</h2>;
  }
  return (
    <div className="max-w-2xl p-6 shadow-md  mx-auto mt-10 bg-white rounded-xl">
      <h1 className="text-sm font-semibold text-gray-500">Projects Details</h1>
      <h2 className="text-3xl font-bold text-gray-900 mt-2">{project.title}</h2>
      <p className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">{project.tech}</p>
      <p className="mt-4 text-gray-700 leading-relaxed">{project.description}</p>
      <button className="mt-6 px-5 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition cursor-pointer" onClick={()=> navigate(-1)}>Back</button>
    </div>
  );
}
export default Projectdata;
