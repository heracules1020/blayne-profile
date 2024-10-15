import React from "react";

const experienceContent = [
  {
    year: "2021 - Present",
    position: " Web Developer",
    compnayName: "Envato",
    details: [`Built applications using ReactJS, React Native, Angular. NodeJS and NestJS`,
    `Analyzed systems flow, data usage, and work processes and investigated 100% of problem areas`,
    `Participated in weekly meetings and code reviews with senior developers`,
    `Built automated tests to raise code quality as part of the development process`,
    `Allowed cross-platform accessibility to the website on any device with primary use on Mobile`,
    `Built and implemented a successful SEO/SEM strategy`],
  },
  {
    year: "2018 - 2021",
    position: "Full Stack Engineer",
    compnayName: "H2tech",
    details: [`Helping companies with building complex web apps, Serverless apps, SaaS, Ecommerce, Blockchain sites`,
    `More professional Scrum/Agile development process`,
    `Took the lead on day-to-day development, weekly meeting, and version control`,
    `Developed creative strategies, coordinated API development and request/response structures.`],
  },
  {
    year: "2016 - 2018",
    position: "Full Stack Developer",
    compnayName: "ITC Management Group",
    details: [`Focused on building B2B applications that require the latest technologies, specifically projects involving 
    Blockchain, Artificial Intelligence, Big Data, and Connected Objects (IoT)`,
    `Mastered most major programming languages and frameworks such as ReactJS, Angular, VueJS, NodeJS, PHP,
    Laravel, Wordpress`,
    `Cloud services such as Azure, Google Cloud, and databases including MongoDB, RDS, Firebase`],
  },
  {
    year: "2015 - 2016",
    position: "Junior Developer",
    compnayName: "Simplifica",
    details: [`Designing database`,
    `Back-end and Front-end implementation`,
    `Functional testing`,
    `Learned some concepts about PHP and how to build a web application fast and cleanly`],
  },
];

const Experience = () => {
  return (
    <ul>
      {experienceContent.map((val, i) => (
        <li key={i}>
          <div className="icon">
            <i className="fa fa-briefcase"></i>
          </div>
          <span className="time open-sans-font text-uppercase">{val.year}</span>
          <h5 className="poppins-font text-uppercase">
            {val.position}
            <span className="place open-sans-font">{val.compnayName}</span>
          </h5>
          {val.details.map((detail, index) => {return <p key={index} className="open-sans-font">- {detail}</p>})}  
        </li>
      ))}
    </ul>
  );
};

export default Experience;
