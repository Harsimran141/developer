import { useParams } from "react-router";
import ProjectsData from "./ProjectsData";
function Projectdata() {
  const { projectId } = useParams();
  const project = ProjectsData.find((item) => item.id === projectId);
  if (project === undefined) {
    return <h2>Project Not found</h2>;
  }
  return (
    <div>
      <h1>Projects Details</h1>
      <h2>{project.title}</h2>
      <p>{project.tech}</p>
      <p>{project.description}</p>
    </div>
  );
}
export default Projectdata;
