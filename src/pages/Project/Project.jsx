import { useLocation, useParams, Link } from "react-router-dom";
import projects from "../Projects/projectCatalog";
import Chart2Experience from "./Chart2Experience/Chart2Experience";
import GroundedChart from "./GroundedChart/GroundedChart";
import InTalk from "./InTalk/InTalk";
import Lifegraphy from "./Lifegraphy/Lifegraphy";
import Skulpt from "./Skulpt/Skulpt";
import Gaze2Prompt from "./Gaze2Prompt/Gaze2Prompt";
import HistoChat from "./HistoChat/HistoChat";
import WrightHere from "./WrightHere/WrightHere";
import LIGS from "./LIGS/LIGS";

import IITP from "./IITP/IITP";
import Fush from "./Fush/Fush";
import Skully from "./Skully/Skully";
import IDS from "./IDS/IDS";
import Maehwasoo from "./Maehwasoo/Maehwasoo";
import Korail from "./Korail/Korail";
import STAT from "./STAT/STAT";
import MultiAgentCoordination from "./MultiAgentCoordination/MultiAgentCoordination";
import TranscendentContact from "./TranscendentContact/TranscendentContact";
import AnnoSketch from "./AnnoSketch/AnnoSketch";
import MasForDataVisualization from "./MasForDataVisualization/MasForDataVisualization";
import DohwaBim from "./DohwaBim/DohwaBim";
import CarbonAccountingAgent from "./CarbonAccountingAgent/CarbonAccountingAgent";

import "./Project.scss";

function ProjectMetadata({ project }) {
    const details = [
        ["Type of Funding", project.funding?.join(", ")],
        ["Clients & Collaborators", project.collaborators?.join(", ")],
        ["Publications", project.publications?.join(", ")],
        ["Subject", project.keywords.join(", ")],
        ["Start Year", project.startYear],
        ["End Year", project.endYear],
        ["Status", [project.isActive ? "Current" : "Past", project.statusNote].filter(Boolean).join(" · ")],
    ];

    return (
        <section className="projectMetadata" aria-label="Project information">
            <h3>Project Information</h3>
            <dl>
                {details.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value ?? "Not documented"}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

function ProjectOverview({ project }) {
    return (
        <div className="ProjectContent">
            <div className="Header">
                <div className="Title">{project.title}</div>
                <p>{project.summary}</p>
            </div>
            {!project.hideDetailImage && (
                <div className="MainContent">
                    <div className="ImageBox">
                        <img src={project.image} alt={project.imageAlt} />
                    </div>
                </div>
            )}
        </div>
    );
}

function Project() {
    const { pid } = useParams();
    const { state } = useLocation();
    const project = projects.find(({ id }) => id.toLowerCase() === pid.toLowerCase());
    const pageProps = {
        "Chart2Experience": <Chart2Experience/>,
        "GroundedChart": <GroundedChart/>,
        "InTalk": <InTalk/>,
        "Lifegraphy": <Lifegraphy/>,
        "Skulpt": <Skulpt/>,
        "Gaze2Prompt": <Gaze2Prompt/>,
        "HistoChat": <HistoChat/>,
        "WrightHere": <WrightHere/>,
        "LIGS": <LIGS/>,
        "IITP": <IITP/>,
        "Fush": <Fush/>,
        "skully": <Skully/>,
        "IDS": <IDS/>, 
        "Korail": <Korail/>,
        "Maehwasoo": <Maehwasoo/>,
        "STAT": <STAT/>,
        "MultiAgentCoordination": <MultiAgentCoordination/>,
        "TranscendentContact": <TranscendentContact/>,
        "AnnoSketch": <AnnoSketch/>,
        "MasForDataVisualization": <MasForDataVisualization/>,
        "DohwaBim": <DohwaBim/>,
        "CarbonAccountingAgent": <CarbonAccountingAgent/>,
    }
    return (
        <div className="Project">
            <div className="backButton">
                <Link to={state?.returnTo ?? "/projects"} className="back-link">
                    ← Back to Projects
                </Link>
            </div>
            {project ? (pageProps[project.id] ?? <ProjectOverview project={project} />) : <p>Project not found</p>}
            {project && <ProjectMetadata project={project} />}
        </div>
    );
}

export default Project;
