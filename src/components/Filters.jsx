import React from "react";
import Select from "react-select";
import { Search, X } from "lucide-react";
import { stripTags } from "./TutCard";

import "../styles/filters.css";

const statusFilter = [
  { label: "Stable", value: "stable" },
  { label: "Beta", value: "beta" },
  { label: "Alpha", value: "alpha" },
];

const levelFilter = [
  { label: "Beginner", value: "beginner" },
  { label: "Advanced", value: "advanced" },
];

export const defaultQuery = {
  text: "",
  topic: "",
  status: ["stable", "beta"],
  language: [],
  video: false,
  level: [],
};

export const hasActiveFilters = (query) =>
  query.text !== "" ||
  query.topic !== "" ||
  query.status.length > 0 ||
  query.language.length > 0 ||
  query.video !== false ||
  query.level.length > 0;

export const filterTutorials = (tutorials, query, curriculaGroups = []) => {
  let filteredTuts = tutorials;

  if (query.topic !== "") {
    const group = curriculaGroups.find((g) => g.name === query.topic);
    if (group) {
      const moduleSet = new Set(group.modules);
      filteredTuts = filteredTuts.filter((tut) => moduleSet.has(tut.id));
    }
  }

  if (query.text !== "") {
    const text = query.text.toLowerCase();
    filteredTuts = filteredTuts.filter(
      (tut) =>
        stripTags(tut.name).toLowerCase().includes(text) ||
        stripTags(tut.description).toLowerCase().includes(text),
    );
  }

  if (query.status.length !== 0) {
    filteredTuts = filteredTuts.filter((tut) =>
      query.status.includes(tut.status),
    );
  }

  if (query.language.length !== 0) {
    filteredTuts = filteredTuts.filter((tut) =>
      query.language.some((qLang) => {
        if (tut.language && tut.language.includes(qLang)) return true;
        if (qLang === "other" && !tut.language) return true;
        return false;
      }),
    );
  }

  if (query.video !== false) {
    filteredTuts = filteredTuts.filter((tut) => tut.videos !== "");
  }

  if (query.level.length !== 0) {
    filteredTuts = filteredTuts.filter((tut) =>
      query.level.some(
        (qlevel) => tut.level === undefined || tut.level.includes(qlevel),
      ),
    );
  }

  return [...new Set(filteredTuts)];
};

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: "32px",
    fontSize: "0.8125rem",
    borderRadius: "6px",
    backgroundColor: "var(--bg-surface)",
    borderColor: state.isFocused
      ? "var(--accent-primary)"
      : "var(--border-subtle)",
    boxShadow: "none",
    "&:hover": { borderColor: "var(--border-strong)" },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "0 8px",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    padding: "4px 6px",
  }),
  clearIndicator: (base) => ({
    ...base,
    padding: "4px",
  }),
  menu: (base) => ({
    ...base,
    fontSize: "0.8125rem",
    zIndex: 20,
  }),
};

const Filters = ({ tutorials, curriculaGroups = [], query, setQuery }) => {
  const allLanguages = tutorials.reduce(
    (acc, tut) => acc.concat(tut.language || []),
    [],
  );
  const languageFilter = [...new Set(allLanguages)].map((lang) => ({
    label: lang.charAt(0).toUpperCase() + lang.slice(1),
    value: lang,
  }));

  const topicFilter = curriculaGroups.map((g) => ({
    label: g.name,
    value: g.name,
  }));

  const active = hasActiveFilters(query);

  return (
    <div className="filters">
      <div className="filters-search-row">
        <div className="text-input" title="Search tutorials">
          <Search
            className="search-icon"
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="text"
            aria-label="Search tutorials"
            placeholder="Search tutorials by title or description..."
            value={query.text}
            onChange={(e) => setQuery({ ...query, text: e.target.value })}
          />
        </div>
        {active && (
          <button
            type="button"
            className="clear-filters-btn"
            onClick={() => setQuery(defaultQuery)}
          >
            <X size={14} strokeWidth={1.75} aria-hidden="true" />
            Clear all
          </button>
        )}
      </div>

      <div className="filters-controls">
        <div className="filters-primary">
          <div className="select-input" title="Topic">
            <Select
              instanceId="topic"
              styles={selectStyles}
              options={topicFilter}
              isClearable
              placeholder="Topic"
              value={topicFilter.find((o) => o.value === query.topic) || null}
              onChange={(opt) =>
                setQuery({ ...query, topic: opt ? opt.value : "" })
              }
            />
          </div>

          <div className="select-input" title="Level">
            <Select
              instanceId="level"
              styles={selectStyles}
              closeMenuOnSelect={false}
              isMulti
              options={levelFilter}
              isClearable
              placeholder="Level"
              value={levelFilter.filter((o) => query.level.includes(o.value))}
              onChange={(opts) =>
                setQuery({ ...query, level: (opts || []).map((o) => o.value) })
              }
            />
          </div>

          <div className="select-input" title="Programming language">
            <Select
              instanceId="language"
              styles={selectStyles}
              closeMenuOnSelect={false}
              isMulti
              options={languageFilter}
              isClearable
              placeholder="Language"
              value={languageFilter.filter((o) =>
                query.language.includes(o.value),
              )}
              onChange={(opts) =>
                setQuery({
                  ...query,
                  language: (opts || []).map((o) => o.value),
                })
              }
            />
          </div>
        </div>

        <div className="filters-secondary">
          <div className="select-input select-compact" title="Status">
            <Select
              instanceId="status"
              styles={selectStyles}
              closeMenuOnSelect={false}
              isMulti
              options={statusFilter}
              isClearable
              placeholder="Status"
              value={statusFilter.filter((o) => query.status.includes(o.value))}
              onChange={(opts) =>
                setQuery({ ...query, status: (opts || []).map((o) => o.value) })
              }
            />
          </div>

          <label className="checkbox-input" htmlFor="videos">
            <input
              type="checkbox"
              id="videos"
              checked={query.video}
              onChange={(e) => setQuery({ ...query, video: e.target.checked })}
            />
            <span>Has videos</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Filters;
