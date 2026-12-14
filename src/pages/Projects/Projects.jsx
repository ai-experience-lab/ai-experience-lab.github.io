import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import projects from "./projectCatalog";
import "./Projects.scss";

const currentYear = new Date().getFullYear();
const textSort = (left, right) => left.localeCompare(right, undefined, { numeric: true });

function projectYears({ startYear, endYear, isActive }) {
  if (!startYear) return endYear ? [String(endYear)] : [];

  const lastYear = endYear ?? (isActive ? Math.max(startYear, currentYear) : startYear);
  return Array.from({ length: lastYear - startYear + 1 }, (_, index) => String(startYear + index));
}

const filters = [
  { key: "status", label: "Status", values: (project) => [project.isActive ? "Current" : "Past"] },
  { key: "year", label: "Period", values: projectYears },
  {
    key: "funding",
    label: "Fundings",
    options: [...new Set(["Class", "Thesis", ...projects.flatMap((project) => project.funding ?? [])])].sort(textSort),
    values: (project) => project.funding ?? [],
  },
  {
    key: "publication",
    label: "Publications",
    options: ["Papers", "Posters and Extended Abstracts", "Design Awards", "Exhibitions"],
    values: (project) => project.publicationTypes ?? [],
    showCounts: true,
  },
  { key: "keyword", label: "Subject", values: (project) => project.keywords, showCounts: true, sortByCount: true },
].map((filter) => {
  const counts = new Map();
  projects.forEach((project) => {
    new Set(filter.values(project)).forEach((value) => {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    });
  });

  return {
    ...filter,
    options: filter.options ?? [...counts.keys()].sort((left, right) => {
      const countDifference = filter.sortByCount ? counts.get(right) - counts.get(left) : 0;
      return countDifference || textSort(left, right);
    }),
    counts: filter.showCounts ? counts : null,
  };
});

function ProjectList({ items, returnTo }) {
  if (!items.length) return null;

  return (
    <ul className="projectList">
      {items.map((project) => {
        const to = `/project/${project.id}`;
        const [category, ...details] = project.cardLabel.split(" · ");
        const { startYear, endYear } = project;
        const period = startYear && endYear && startYear !== endYear
          ? `${startYear}–${endYear}`
          : startYear ?? endYear;

        return (
          <li className="project" key={project.id}>
            <div className="image">
              <Link to={to} state={{ returnTo }}>
                <img
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  className={project.imageClassName}
                  style={project.imageStyle}
                />
              </Link>
            </div>
            <div className="title">
              <Link to={to} state={{ returnTo }}>{project.title}</Link>
              <span className="time">
                <b>{category}</b>{[...details, period].filter(Boolean).map((detail) => ` · ${detail}`).join("")}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Projects() {
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const filterQuery = searchParams.toString();
  const query = searchParams.get("q") ?? "";
  const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const selectedFilters = filters.map((filter) => ({
    ...filter,
    selected: searchParams.has(filter.key)
      ? filter.options.filter((option) => searchParams.getAll(filter.key).includes(option))
      : filter.options,
  }));

  const matchingProjects = projects.filter((project) => {
    const matchesFilters = selectedFilters.every(({ selected, options, values }) =>
      selected.length === options.length || values(project).some((value) => selected.includes(value))
    );
    const searchableText = [
      project.title, project.cardLabel, project.summary, project.statusNote,
      ...(project.collaborators ?? []),
      ...(project.publications ?? []),
      ...filters.flatMap(({ values }) => values(project)),
    ].filter(Boolean).join(" ").toLowerCase();

    return matchesFilters && searchTerms.every((term) => searchableText.includes(term));
  });
  const sortedProjects = matchingProjects
    .map((project) => ({ project, latestYear: Number(projectYears(project).at(-1) ?? 0) }))
    .sort((left, right) => right.latestYear - left.latestYear)
    .map(({ project }) => project);
  const returnTo = filterQuery ? `/projects?${filterQuery}` : "/projects";

  function updateFilter(key, selected, options) {
    const next = new URLSearchParams(searchParams);
    next.delete(key);
    if (!selected.length) next.set(key, "");
    else if (selected.length < options.length) selected.forEach((value) => next.append(key, value));
    setSearchParams(next, { replace: true });
  }

  function toggleFilterOption(key, option, selected, options) {
    if (selected.length === options.length) {
      updateFilter(key, [option], options);
      return;
    }

    const nextSelection = selected.includes(option)
      ? selected.filter((value) => value !== option)
      : [...selected, option];
    updateFilter(key, nextSelection, options);
  }

  return (
    <div className="page projects">
      <div className="pageTitle">Projects</div>
      <section className="projectFilters" aria-label="Filter projects">
        <div className="projectSearch">
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams);
              const value = event.target.value;
              if (value) next.set("q", value);
              else next.delete("q");
              setSearchParams(next, { replace: true });
            }}
          />
          {(query || selectedFilters.some(({ selected, options }) => selected.length < options.length)) && (
            <button className="clearProjectFilters" type="button" onClick={() => setSearchParams({}, { replace: true })}>
              Clear
            </button>
          )}
        </div>
        <button
          className="projectFilterToggle"
          type="button"
          aria-expanded={filtersExpanded}
          aria-controls="project-filter-rows"
          onClick={() => setFiltersExpanded((expanded) => !expanded)}
        >
          {filtersExpanded ? "Hide filters" : "Show filters"}
        </button>
        <div id="project-filter-rows" className="projectFilterRows" data-expanded={filtersExpanded}>
          {selectedFilters.map(({ key, label, options, selected, counts }) => (
            <div className="projectFilterRow" role="group" aria-labelledby={`project-filter-${key}`} key={key}>
              <span className="projectFilterLabel" id={`project-filter-${key}`}>{label}</span>
              <div className="projectFilterOptions">
                {options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected.includes(option)}
                    onClick={() => toggleFilterOption(key, option, selected, options)}
                  >
                    {option}
                    {counts && (
                      <span className="projectFilterCount"> ({counts.get(option) ?? 0})</span>
                    )}
                  </button>
                ))}
                <button className="projectFilterAction" type="button" aria-label={`Select all ${label} options`} onClick={() => updateFilter(key, options, options)}>
                  +
                </button>
                <button className="projectFilterAction" type="button" aria-label={`Deselect all ${label} options`} onClick={() => updateFilter(key, [], options)}>
                  −
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="projectResultCount" role="status">
          {matchingProjects.length} out of {projects.length} projects were shown
        </p>
      </section>

      {matchingProjects.length === 0 && <p className="emptyProjects">No projects match your search and filters.</p>}
      <ProjectList items={sortedProjects} returnTo={returnTo} />
    </div>
  );
}

export default Projects;
