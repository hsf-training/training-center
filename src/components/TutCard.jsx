import React from "react";
import { ExternalLink, GitBranch, PlayCircle } from "lucide-react";

// styles
import "../styles/tutCard.css";

// Names and descriptions may contain HTML (e.g. <code>), which can't be used
// in attributes like alt or title
export const stripTags = (html) => html.replace(/<[^>]*>/g, "");

const ICON_PROPS = {
  "aria-hidden": true,
  size: 14,
  strokeWidth: 1.75,
};

const repositoryLabel = (url) => {
  const host = new URL(url).hostname;
  if (host === "github.com") return "GitHub";
  if (host === "gitlab.com" || host.startsWith("gitlab.")) return "GitLab";
  return "Repository";
};

const statusDescriptionMapping = {
  stable: "",
  beta: "Beta testing",
  alpha: "Early development",
};
const statusClassMapping = {
  stable: "",
  beta: "status beta",
  alpha: "status alpha",
};

// markup
const TutCard = ({ tut }) => {
  const name = stripTags(tut.name);
  const statusLabel = statusDescriptionMapping[tut.status];

  return (
    <div className="tutCard">
      <div className="tutCard-header">
        {/* hero-image */}
        <div className="tutCardImg">
          <img className="hero-image" src={tut.imageSrc} alt={name} />
        </div>
        {statusLabel ? (
          <span className={statusClassMapping[tut.status]}>{statusLabel}</span>
        ) : null}
      </div>

      {/* texts */}
      <div className="tutCardText">
        {/* title, its link covers the whole card */}
        <a
          className="tutCardLink"
          title={name}
          href={tut.webpage}
          target="_blank"
          rel="noopener"
        >
          <h3 dangerouslySetInnerHTML={{ __html: tut.name }} />
        </a>

        {/* description */}
        <p dangerouslySetInnerHTML={{ __html: tut.description }} />
      </div>

      {/* repository and videos links */}
      <div className="links">
        <div className="additionals">
          {tut.repository !== "" ? (
            <a
              title="Repository"
              href={tut.repository}
              target="_blank"
              rel="noopener"
            >
              <GitBranch {...ICON_PROPS} />
              <span>{repositoryLabel(tut.repository)}</span>
              <ExternalLink {...ICON_PROPS} />
            </a>
          ) : null}
        </div>
        <div className="videos">
          {tut.videos !== "" ? (
            <a title="Videos" href={tut.videos} target="_blank" rel="noopener">
              <PlayCircle {...ICON_PROPS} />
              <span>Videos</span>
              <ExternalLink {...ICON_PROPS} />
            </a>
          ) : null}
        </div>
      </div>

      <div className={statusClassMapping[tut.status]} title={tut.status}>
        {statusDescriptionMapping[tut.status]}
      </div>
    </div>
  );
};

export default TutCard;
