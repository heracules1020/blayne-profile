import React from "react";

const skillsContent = [
  { skillClass: "p95", skillPercent: "95", skillName: "HTML" },
  { skillClass: "p95", skillPercent: "95", skillName: "JAVASCRIPT" },
  { skillClass: "p95", skillPercent: "95", skillName: "CSS" },
  { skillClass: "p90", skillPercent: "90", skillName: "PHP" },
  { skillClass: "p90", skillPercent: "90", skillName: "WORDPRESS" },
  { skillClass: "p95", skillPercent: "95", skillName: "JQUERY" },
  { skillClass: "p85", skillPercent: "85", skillName: "ANGULAR" },
  { skillClass: "p90", skillPercent: "90", skillName: "REACT" },
  { skillClass: "p85", skillPercent: "85", skillName: "Vue" },
  { skillClass: "p90", skillPercent: "90", skillName: "NextJS" },
  { skillClass: "p90", skillPercent: "90", skillName: "GatsbyJS" },
  { skillClass: "p85", skillPercent: "85", skillName: "NuxtJS" },
  { skillClass: "p85", skillPercent: "85", skillName: "NodeJS" },
  { skillClass: "p85", skillPercent: "85", skillName: "NestJS" },
  { skillClass: "p85", skillPercent: "95", skillName: "MySQL" },
  { skillClass: "p85", skillPercent: "90", skillName: "Postgres" },
  { skillClass: "p85", skillPercent: "85", skillName: "MongoDB" },
];

const Skills = () => {
  return (
    <>
      {skillsContent.map((val, i) => (
        <div className="col-6 col-md-3 mb-3 mb-sm-5" key={i}>
          <div className={`c100 ${val.skillClass}`}>
            <span>{val.skillPercent}%</span>
            <div className="slice">
              <div className="bar"></div>
              <div className="fill"></div>
            </div>
          </div>
          <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">
            {val.skillName}
          </h6>
        </div>
      ))}
    </>
  );
};

export default Skills;
