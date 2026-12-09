import chartDescription from "./chart-description.jpg";
import authoringPipeline from "./authoring-pipeline.jpg";

function MasForDataVisualization() {
  return (
    <div className="ProjectContent">
      <div className="Header">
        <div className="Remarks">Research · Data Visualization</div>
        <div className="Title">Multi-Agent System for Data Visualization and Chart Captioning</div>
        <div className="Subtitle">Tracing and Probing Inter-Agent Failures in Chart and Description Authoring</div>
        <div className="Researchers">SeonGyeom Kim</div>
      </div>

      <div className="MainContent">
        <div className="halfColumn">
          <h3>Authoring Charts and Structured Descriptions</h3>
          <p>This research extends an internship project with Adobe Research.</p>
          <p>
            A useful chart description connects what readers can see in a visualization to the numbers that support it. This project studies how specialized language-model agents author charts and hierarchical descriptions together, and how errors are corrected, persist, or propagate when agents revise one another’s work.
          </p>
        </div>

        <div className="ImageBox">
          <img src={chartDescription} alt="A grouped bar chart of home and away outcomes alongside a hierarchy of chart details, visual insights, and supporting statistics and tables" />
        </div>

        <div className="halfColumn">
          <h3>How the Agents Work Together</h3>
          <p>
            Given a dataset and an authoring goal, four stages produce a Vega-Lite chart and describe its visual encodings, identify patterns visible in the chart, use SQL to derive supporting statistics and tables, and write a summary that serves as the entry point to the description. Each stage pairs a generator with a validator. Later agents can request that an earlier agent regenerate an output when they encounter a problem.
          </p>
        </div>

        <div className="ImageBox">
          <img src={authoringPipeline} alt="Four generator–validator stages for chart design, visual insights, statistical evidence, and summary writing" />
        </div>

        <div className="halfColumn">
          <h3>Where the Workflow Broke Down</h3>
          <p>
            The study ran 250 authoring cases across ten datasets and five generator configurations. Of these, 195 completed all four stages and 55 ended after final validator rejection. Validators approved 818 of 1,484 generated candidates, and 720 of the approved candidates passed within two validation rounds.
          </p>
          <p>
            A review of 117 execution records identified 189 failures across 80 records. The two largest categories were departures from task requirements (101) and mismatches between agents’ reported reasoning and their actions (54). In one example, a validator approved a revised table using an explanation that still referred to three breeds, even though the revised text named four.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Which Failures Recurred?</h3>
          <p>
            The researchers restored the recorded conditions immediately before each of the 189 failures and replayed the relevant action five times. In the preliminary automated assessment, 66 failures recurred in all five replays, 48 never recurred, and 75 recurred in some replays. Human validation of these judgments is pending. These counts describe recurrence from selected starting points.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MasForDataVisualization;
