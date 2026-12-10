import React from "react";
import {
  Users,
  GitPullRequest,
  BookPlus,
  HandHelping,
  CalendarPlus,
  ExternalLink,
} from "lucide-react";

const ICONS = {
  meetings: Users,
  bugs: GitPullRequest,
  module: BookPlus,
  workshop: HandHelping,
  organize: CalendarPlus,
};

const ContributeCard = ({ iconKey, title, description, links }) => {
  const Icon = ICONS[iconKey] || BookPlus;

  return (
    <article className="contributeCard">
      <div className="contributeCard-icon">
        <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="contributeCard-title">{title}</h3>
      <p className="contributeCard-desc">{description}</p>
      <div className="contributeCard-links">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="contributeCard-link"
          >
            <span>{link.label}</span>
            <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
};

export default ContributeCard;
