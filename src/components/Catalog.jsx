import * as React from "react";
import { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

import TutCard from "./TutCard";
import TopicCard from "./TopicCard";
import Filters, { defaultQuery, filterTutorials } from "./Filters";

import "../styles/style.css";

const Catalog = ({ tutorials, curriculaGroups }) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [query, setQuery] = useState(defaultQuery);
  const tuts = filterTutorials(tutorials, query, curriculaGroups);

  const handleSelectTopic = (topicName) => {
    setQuery((prev) => ({ ...prev, topic: topicName }));
    setTabIndex(2);
  };

  const handleTabSelect = (index) => {
    if (tabIndex === 2 && index !== 2) {
      setQuery(defaultQuery);
    }
    setTabIndex(index);
  };

  return (
    <Tabs selectedIndex={tabIndex} onSelect={handleTabSelect}>
      <TabList>
        <Tab>Explore by Topic</Tab>
        <Tab>Guided Curriculum</Tab>
        <Tab>All Tutorials</Tab>
      </TabList>

      <TabPanel>
        <div className="topics-grid">
          {curriculaGroups.map((group) => {
            const uniqueIds = [...new Set(group.modules)];
            const groupTuts = uniqueIds
              .map((id) => tutorials.find((x) => x.id === id))
              .filter(Boolean);
            const videoCount = groupTuts.filter(
              (tut) => tut.videos && tut.videos !== "",
            ).length;

            return (
              <TopicCard
                key={group.name}
                name={group.name}
                description={group.description}
                count={groupTuts.length}
                videoCount={videoCount}
                onSelect={handleSelectTopic}
              />
            );
          })}
        </div>
      </TabPanel>

      <TabPanel>
        <div className="curriculum-list">
          {curriculaGroups.map((group) => (
            <section className="curriculumGroup-container" key={group.name}>
              <h3>{group.name}</h3>
              {group.description && (
                <p className="curriculumGroup-description">
                  {group.description}
                </p>
              )}
              <div className="tuts-container">
                {group.modules.map((id) => {
                  const tut = tutorials.find((x) => x.id === id);
                  if (!tut) return null;
                  return (
                    <div className="tutCard-container" key={id}>
                      <TutCard tut={tut} />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </TabPanel>

      <TabPanel>
        <Filters
          tutorials={tutorials}
          curriculaGroups={curriculaGroups}
          query={query}
          setQuery={setQuery}
        />

        <div className="tuts-container">
          {tuts.length === 0 ? (
            <div className="no-tuts">
              <p>No Tutorials Found.</p>
            </div>
          ) : (
            tuts.map((tut) => (
              <div className="tutCard-container" key={tut.id}>
                <TutCard tut={tut} />
              </div>
            ))
          )}
        </div>
      </TabPanel>
    </Tabs>
  );
};

export default Catalog;
