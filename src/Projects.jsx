import ProjectsData from "./ProjectsData";
import { Link } from "react-router";
function Project(){
    return(
        <div>
            <h1>Project</h1>
            {
                ProjectsData.map((item,index)=>(
                    <p key={item.id}>
                     <Link to={"/project/" + item.id}>{item.title}</Link>
                    </p>
                ))
            }
        </div>
    )
}
export default Project;