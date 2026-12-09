import buildingInformationManagement from "../../../images/project_photo/building-information-management.jpg";

function DohwaBim() {
  return (
    <div className="ProjectContent">
      <div className="Header">
        <div className="Date">
          <div className="ProjectDateTitle">2026–2028</div>
        </div>
        <div className="Remarks">Government-Funded R&amp;D · Led by Dohwa Engineering</div>
        <div className="Title">Evaluation Framework for Smart Farm Management</div>
        <div className="Subtitle">Integrating BIM, AI, and Digital Twins for Smart Farm Operations</div>
      </div>

      <div className="MainContent">
        <div className="ImageBox">
          <img src={buildingInformationManagement} alt="Concept illustration of a building information model showing structural and mechanical systems" />
        </div>

        <div className="halfColumn">
          <h3>Government R&amp;D Project</h3>
          <p>
            This research is part of <em>Development of an Integrated Platform for Full-Lifecycle Facility Operation Based on BIM-AI-Digital Twin Convergence</em> (RS-2026-25542634), funded by Korea’s Ministry of Trade, Industry and Resources through the 중견중소기업 상생형 혁신도약사업 and administered by the Korea Institute for Advancement of Technology (KIAT). The project runs from April 2026 through December 2028.
          </p>
          <p>
            Dohwa Engineering leads platform integration, BIM development, and testbed construction. Manna CEA develops the wireless sensor and distributed control systems. AVALVE develops the AI forecasting and digital twin simulation modules. KAIST’s AI Experience Lab contributes commissioned research on validating the operational AI architecture and studying transfer learning for adapting predictive models across facilities.
          </p>
        </div>

        <div className="halfColumn">
          <h3>From Facility Models to Farm Operations</h3>
          <p>
            The platform aims to carry facility information from design and construction into day-to-day operations. Smart farms are the first application. In its first-year technical review, the lab examined BIM practices, smart farm deployments, and applications of AI and digital twins, then proposed how to compare the platform with existing operating practices in fully controlled container farms and semi-controlled greenhouses.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Connecting Facility Data, Forecasts, and Operator Decisions</h3>
          <p>
            BIM identifies spaces, equipment, and their relationships. IoT observations link sensor readings to the equipment and growing zones they represent. The proposed tests check device identity, units, timestamps, calibration history, and whether those relationships remain accurate when sensors are moved or replaced.
          </p>
          <p>
            AI forecasts and diagnostics can inform decisions about the growing environment and production planning. A digital twin updates the facility’s digital state and can simulate changes to operating conditions. The evaluation follows each event from observation through recommendation, approval or manual override, equipment action, and the measured response. For example, an irrigation fault test uses actual flow measurements to confirm that water delivery has recovered after a restart.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Validation Roadmap</h3>
          <ol>
            <li><strong>2026 · Platform design and lab-scale testing.</strong> Define the BIM data model and sensor architecture, develop initial AI models, and test how readings are mapped to growing zones.</li>
            <li><strong>2027 · Container testbed.</strong> Integrate the modules with physical equipment and test command execution, operator intervention, and recovery from irrigation, heating, and communication faults.</li>
            <li><strong>2028 · Greenhouse field trial.</strong> Extend validation to an irregularly shaped greenhouse, compare operations over a growing cycle, and prepare a standard engineering, procurement, and construction (EPC) package.</li>
          </ol>
          <p>
            The review proposes agreeing on a baseline, independent reference measurements, and acceptance criteria before each trial. These are proposed evaluation measures for future field validation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DohwaBim;
