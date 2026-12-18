import ProjectsData from "./ProjectsData";
import { Link } from "react-router";
function Project(){
    return(
        <div className="max-w-4xl mx-auto p-6 mt-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Project</h1>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {
                ProjectsData.map((item)=>(
                   <Link
  key={item.id}
  to={"/project/" + item.id}
  className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition border border-gray-100"
>
  <h2 className="text-xl font-semibold text-gray-900">{item.title}</h2>
  <p className="mt-2 inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
    {item.tech}
  </p>
</Link>
                ))
            }
            </div>
        </div>
    )
}
export default Project;