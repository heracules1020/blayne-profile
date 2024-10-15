import React from "react";

const personalInfoContent = [
  { meta: "first name", metaInfo: "Blayne", hasColor: "" },
  { meta: "last name", metaInfo: "Nguyen", hasColor: "" },
  { meta: "Age", metaInfo: "32", hasColor: "" },
  { meta: "Address", metaInfo: "Goodlettsville, TN", hasColor: "" },
  { meta: "phone", metaInfo: "+14706453534", hasColor: "" },
  { meta: "Email", metaInfo: "blanynenguyen@gmail.com", hasColor: "" },
  { meta: "Skype", metaInfo: "live:heracules1020", hasColor: "" },
  { meta: "langages", metaInfo: "English", hasColor: "" },
];

const PersonalInfo = () => {
  return (
    <ul className="about-list list-unstyled open-sans-font">
      {personalInfoContent.map((val, i) => (
        <li key={i}>
          <span className="title">{val.meta}: </span>
          <span
            className={`value d-block d-sm-inline-block d-lg-block d-xl-inline-block ${val.hasColor}`}
          >
            {val.metaInfo}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default PersonalInfo;
