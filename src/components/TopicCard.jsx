import React from "react";
import {
  Terminal,
  Code2,
  Cpu,
  Atom,
  BarChart3,
  Archive,
  BookOpen,
  Sparkles,
  Globe,
  Folder,
  ArrowRight,
} from "lucide-react";

const TOPIC_ICONS = {
  Basic: Terminal,
  "Software Development and Deployment": Code2,
  "C++ corner": Cpu,
  "HEP specific tools": Atom,
  "Data Analysis": BarChart3,
  "Analysis preservation": Archive,
  "Complete courses": BookOpen,
  "Julia corner": Sparkles,
  "Spanish corner": Globe,
};

const TopicCard = ({ name, description, count, videoCount = 0, onSelect }) => {
  const Icon = TOPIC_ICONS[name] || Folder;

  return (
    <button type="button" className="topicCard" onClick={() => onSelect(name)}>
      <div className="topicCard-header">
        <span className="topicCard-icon">
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="topicCard-count">
          {count} {count === 1 ? "tutorial" : "tutorials"}
          {videoCount > 0 ? ` · ${videoCount} with videos` : ""}
        </span>
      </div>
      <h3 className="topicCard-title">{name}</h3>
      {description && <p className="topicCard-desc">{description}</p>}
      <span className="topicCard-action">
        Browse topic{" "}
        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </button>
  );
};

export default TopicCard;
