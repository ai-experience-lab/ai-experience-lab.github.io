import carbonAccountingCover from "../../../images/project_photo/carbon-accounting-agent.jpg";

function CarbonAccountingAgent() {
  return (
    <div className="ProjectContent">
      <div className="Header">
        <div className="Date">
          <div className="ProjectDateTitle">2026–2027</div>
        </div>
        <div className="Remarks">Government-Funded R&amp;D · Led by 2PM Lab</div>
        <div className="Title">Carbon Accounting Agent</div>
        <div className="Subtitle">Preparing Procurement Data and Reviewing Corporate Emissions Disclosures</div>
      </div>

      <div className="MainContent">
        <div className="ImageBox">
          <img src={carbonAccountingCover} alt="Concept illustration of an emissions dashboard with an AI assistant" />
        </div>

        <div className="halfColumn">
          <h3>Government-Funded Carbon Accounting Platform</h3>
          <p>
            This research contributes to <em>Multi-Agent AI 기반 신뢰가능 탄소회계 플랫폼</em>, a government-funded project under the AI응용제품 신속상용화 지원사업(환경), administered by the Korea Environmental Industry &amp; Technology Institute (KEITI). The agreement lists July 2026 through December 2027 as the overall project period.
          </p>
          <p>
            2PM Lab (오후두시랩) leads platform operations and commercialization. EcoSian (에코시안) contributes market demand analysis and supports commercialization. KAIST participates through a commissioned research workstream that designs and develops AI agents for checking data before emissions calculations and for analyzing and evaluating companies.
          </p>
          <p>
            The KAIST workstream prototypes two workflows. One prepares procurement records for emissions calculations. The other extracts comparable figures from sustainability reports. Both link results to source evidence and flag cases that need human review.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Agent 1: Preparing Procurement Records</h3>
          <p>
            The prototype focuses on Scope 3 Category 1, purchased goods and services. Users upload an Excel or CSV file, select the relevant sheet and header, and map source columns to calculation fields. The agent asks targeted questions when the records leave room for interpretation, such as whether to use ordered, received, or invoiced quantities.
          </p>
          <p>
            Rule-based grouping lets users review recurring purchases together. The prototype checks whether each transaction has the information needed for a weight-based or spend-based calculation. It uses illustrative emissions factors to demonstrate the workflow and traces results back to source rows. Transactions with unresolved inputs remain flagged. Reporting-grade factors and company-specific accounting rules still require validation.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Agent 2: Reading Reports and Comparing Companies</h3>
          <p>
            Agent 2 extracts Scope 1, Scope 2, and Scope 3 emissions, including individual Scope 3 categories, from sustainability report PDFs. When the report does not support a clear figure for the target entity, the workflow leaves the value open for review and identifies candidate source pages.
          </p>
          <p>
            The project processed 204 reports from 202 listed companies, and reviewers checked 4,915 company-year-metric entries against the source documents. In a separate end-to-end rerun without previously resolved values, 95.56% of 4,867 evaluated entries matched the human-verified reference, 2.61% were left for review, and 1.83% returned an incorrect value without a flag.
          </p>
          <p>
            The benchmarking prototype compares Scope 1 and 2 emissions per unit of revenue among industry peers. Where Scope 3 figures are missing, it can display a peer-based estimate separately from disclosed figures. Estimated values stay out of reported totals and rankings.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CarbonAccountingAgent;
