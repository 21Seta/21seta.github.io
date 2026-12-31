import Portfolio from "./portfolio";
import Depth from "./depth";
import {defaults} from "./profile";
import {initialProjects} from "./projects";
export default function Page(){
 return <><Depth/><Portfolio person={defaults} work={{items:initialProjects.filter(p=>!p.hidden),revision:0}}/></>
}
