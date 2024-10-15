exports.id = 896;
exports.ids = [896];
exports.modules = {

/***/ 4275:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"src":"/_next/static/media/cancel.25908147.svg","height":512,"width":512});

/***/ }),

/***/ 8212:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);


const Address = ()=>{
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                className: "open-sans-font custom-span-contact position-relative",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("i", {
                        className: "fa fa-map position-absolute"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                        className: "d-block",
                        children: "Address Point"
                    }),
                    "112 Ashlea Ct, Goodlettsville, TN, 37072"
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                className: "open-sans-font custom-span-contact position-relative",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("i", {
                        className: "fa fa-envelope-open position-absolute"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                        className: "d-block",
                        children: "mail me"
                    }),
                    " ",
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                        href: "mailto:mailto:blanynenguyen@gmail.com",
                        children: "blanynenguyen@gmail.com"
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                className: "open-sans-font custom-span-contact position-relative",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("i", {
                        className: "fa fa-phone-square position-absolute"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                        className: "d-block",
                        children: "call me"
                    }),
                    " ",
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                        href: "Tel: +14706453534",
                        children: "+1 (470) 645-3534"
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Address);


/***/ }),

/***/ 6047:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _emailjs_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7163);
/* harmony import */ var _emailjs_browser__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_emailjs_browser__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_toastify__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3590);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8819);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_4__);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([react_toastify__WEBPACK_IMPORTED_MODULE_3__]);
react_toastify__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];





const Contact = ()=>{
    const form = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)();
    const sendEmail = (e)=>{
        e.preventDefault();
        _emailjs_browser__WEBPACK_IMPORTED_MODULE_2___default().sendForm("service_sabc9lb", "template_u6qlymr", form.current, "br-zhwMI-W_uo4DYh").then((result)=>{
            console.log(result);
            react_toastify__WEBPACK_IMPORTED_MODULE_3__.toast.success("Message Sent Successfully!", {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            });
            document.getElementById("myForm").reset();
        }, (error)=>{
            react_toastify__WEBPACK_IMPORTED_MODULE_3__.toast.error("Ops Message Not Sent!", {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            });
        });
    };
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("form", {
            id: "myForm",
            className: "contactform",
            ref: form,
            onSubmit: sendEmail,
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "col-12 col-md-6",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "form-group",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("input", {
                                type: "text",
                                name: "name",
                                placeholder: "YOUR NAME",
                                required: true
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "col-12 col-md-6",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "form-group",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("input", {
                                type: "email",
                                name: "user_email",
                                placeholder: "YOUR EMAIL",
                                required: true
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "col-12 col-md-12",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "form-group",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("input", {
                                type: "text",
                                name: "subject",
                                placeholder: "YOUR SUBJECT",
                                required: true
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "col-12",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "form-group",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("textarea", {
                                name: "message",
                                placeholder: "YOUR MESSAGE",
                                required: true
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "col-12",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", {
                            type: "submit",
                            className: "button",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                    className: "button-text",
                                    children: "Send Message"
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                    className: "button-icon fa fa-send"
                                })
                            ]
                        })
                    })
                ]
            })
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Contact);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 9830:
/***/ ((__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);


const SocialShare = [
    {
        iconName: "fa fa-linkedin",
        link: ""
    },
    {
        iconName: "fa fa-github",
        link: "https://github.com/heracules1020"
    }
];
const Social = ()=>{
    return /*#__PURE__*/ _jsx("ul", {
        className: "social list-unstyled pt-1 mb-5",
        children: SocialShare.map((val, i)=>/*#__PURE__*/ _jsx("li", {
                children: /*#__PURE__*/ _jsx("a", {
                    href: val.link,
                    target: "_blank",
                    rel: "noreferrer",
                    children: /*#__PURE__*/ _jsx("i", {
                        className: val.iconName
                    })
                })
            }, i))
    });
};
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = ((/* unused pure expression or super */ null && (Social)));


/***/ }),

/***/ 9615:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ about)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
;// CONCATENATED MODULE: ./src/components/about/Achievements.jsx


const achievementsContent = [
    {
        title: "7",
        subTitle1: "years of",
        subTitle2: "experience"
    },
    {
        title: "43",
        subTitle1: "completed",
        subTitle2: "projects"
    },
    {
        title: "35",
        subTitle1: "Happy",
        subTitle2: "customers"
    },
    {
        title: "23",
        subTitle1: "Startup",
        subTitle2: "companies"
    }
];
const Achievements = ()=>{
    return /*#__PURE__*/ jsx_runtime_.jsx("div", {
        className: "row",
        children: achievementsContent.map((val, i)=>/*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "col-6",
                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "box-stats with-margin",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                            className: "poppins-font position-relative",
                            children: val.title
                        }),
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                            className: "open-sans-font m-0 position-relative text-uppercase",
                            children: [
                                val.subTitle1,
                                " ",
                                /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                    className: "d-block",
                                    children: val.subTitle2
                                })
                            ]
                        })
                    ]
                })
            }, i))
    });
};
/* harmony default export */ const about_Achievements = (Achievements);

;// CONCATENATED MODULE: ./src/components/about/Education.jsx


const educationContent = [
    {
        year: "2015",
        degree: "Bachelor's Degree",
        institute: "Toyohashi University of Technology",
        details: `Computer Science`
    }
];
const Education = ()=>{
    return /*#__PURE__*/ _jsx("ul", {
        children: educationContent.map((val, i)=>/*#__PURE__*/ _jsxs("li", {
                children: [
                    /*#__PURE__*/ _jsx("div", {
                        className: "icon",
                        children: /*#__PURE__*/ _jsx("i", {
                            className: "fa fa-briefcase"
                        })
                    }),
                    /*#__PURE__*/ _jsx("span", {
                        className: "time open-sans-font text-uppercase",
                        children: val.year
                    }),
                    /*#__PURE__*/ _jsxs("h5", {
                        className: "poppins-font text-uppercase",
                        children: [
                            val.degree,
                            /*#__PURE__*/ _jsx("span", {
                                className: "place open-sans-font",
                                children: val.institute
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "open-sans-font",
                        children: val.details
                    })
                ]
            }, i))
    });
};
/* harmony default export */ const about_Education = ((/* unused pure expression or super */ null && (Education)));

;// CONCATENATED MODULE: ./src/components/about/Experience.jsx


const experienceContent = [
    {
        year: "2021 - Present",
        position: " Web Developer",
        compnayName: "Envato",
        details: [
            `Built applications using ReactJS, React Native, Angular. NodeJS and NestJS`,
            `Analyzed systems flow, data usage, and work processes and investigated 100% of problem areas`,
            `Participated in weekly meetings and code reviews with senior developers`,
            `Built automated tests to raise code quality as part of the development process`,
            `Allowed cross-platform accessibility to the website on any device with primary use on Mobile`,
            `Built and implemented a successful SEO/SEM strategy`
        ]
    },
    {
        year: "2018 - 2021",
        position: "Full Stack Engineer",
        compnayName: "H2tech",
        details: [
            `Helping companies with building complex web apps, Serverless apps, SaaS, Ecommerce, Blockchain sites`,
            `More professional Scrum/Agile development process`,
            `Took the lead on day-to-day development, weekly meeting, and version control`,
            `Developed creative strategies, coordinated API development and request/response structures.`
        ]
    },
    {
        year: "2016 - 2018",
        position: "Full Stack Developer",
        compnayName: "ITC Management Group",
        details: [
            `Focused on building B2B applications that require the latest technologies, specifically projects involving 
    Blockchain, Artificial Intelligence, Big Data, and Connected Objects (IoT)`,
            `Mastered most major programming languages and frameworks such as ReactJS, Angular, VueJS, NodeJS, PHP,
    Laravel, Wordpress`,
            `Cloud services such as Azure, Google Cloud, and databases including MongoDB, RDS, Firebase`
        ]
    },
    {
        year: "2015 - 2016",
        position: "Junior Developer",
        compnayName: "Simplifica",
        details: [
            `Designing database`,
            `Back-end and Front-end implementation`,
            `Functional testing`,
            `Learned some concepts about PHP and how to build a web application fast and cleanly`
        ]
    }
];
const Experience = ()=>{
    return /*#__PURE__*/ _jsx("ul", {
        children: experienceContent.map((val, i)=>/*#__PURE__*/ _jsxs("li", {
                children: [
                    /*#__PURE__*/ _jsx("div", {
                        className: "icon",
                        children: /*#__PURE__*/ _jsx("i", {
                            className: "fa fa-briefcase"
                        })
                    }),
                    /*#__PURE__*/ _jsx("span", {
                        className: "time open-sans-font text-uppercase",
                        children: val.year
                    }),
                    /*#__PURE__*/ _jsxs("h5", {
                        className: "poppins-font text-uppercase",
                        children: [
                            val.position,
                            /*#__PURE__*/ _jsx("span", {
                                className: "place open-sans-font",
                                children: val.compnayName
                            })
                        ]
                    }),
                    val.details.map((detail, index)=>{
                        return /*#__PURE__*/ _jsxs("p", {
                            className: "open-sans-font",
                            children: [
                                "- ",
                                detail
                            ]
                        }, index);
                    })
                ]
            }, i))
    });
};
/* harmony default export */ const about_Experience = ((/* unused pure expression or super */ null && (Experience)));

;// CONCATENATED MODULE: ./src/components/about/PersonalInfo.jsx


const personalInfoContent = [
    {
        meta: "first name",
        metaInfo: "Blayne",
        hasColor: ""
    },
    {
        meta: "last name",
        metaInfo: "Nguyen",
        hasColor: ""
    },
    {
        meta: "Age",
        metaInfo: "32",
        hasColor: ""
    },
    {
        meta: "Address",
        metaInfo: "Goodlettsville, TN",
        hasColor: ""
    },
    {
        meta: "phone",
        metaInfo: "+14706453534",
        hasColor: ""
    },
    {
        meta: "Email",
        metaInfo: "blanynenguyen@gmail.com",
        hasColor: ""
    },
    {
        meta: "Skype",
        metaInfo: "live:heracules1020",
        hasColor: ""
    },
    {
        meta: "langages",
        metaInfo: "English",
        hasColor: ""
    }
];
const PersonalInfo = ()=>{
    return /*#__PURE__*/ jsx_runtime_.jsx("ul", {
        className: "about-list list-unstyled open-sans-font",
        children: personalInfoContent.map((val, i)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("li", {
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                        className: "title",
                        children: [
                            val.meta,
                            ": "
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                        className: `value d-block d-sm-inline-block d-lg-block d-xl-inline-block ${val.hasColor}`,
                        children: val.metaInfo
                    })
                ]
            }, i))
    });
};
/* harmony default export */ const about_PersonalInfo = (PersonalInfo);

;// CONCATENATED MODULE: ./src/components/about/Skills.jsx


const skillsContent = [
    {
        skillClass: "p95",
        skillPercent: "95",
        skillName: "HTML"
    },
    {
        skillClass: "p95",
        skillPercent: "95",
        skillName: "JAVASCRIPT"
    },
    {
        skillClass: "p95",
        skillPercent: "95",
        skillName: "CSS"
    },
    {
        skillClass: "p90",
        skillPercent: "90",
        skillName: "PHP"
    },
    {
        skillClass: "p90",
        skillPercent: "90",
        skillName: "WORDPRESS"
    },
    {
        skillClass: "p95",
        skillPercent: "95",
        skillName: "JQUERY"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "ANGULAR"
    },
    {
        skillClass: "p90",
        skillPercent: "90",
        skillName: "REACT"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "Vue"
    },
    {
        skillClass: "p90",
        skillPercent: "90",
        skillName: "NextJS"
    },
    {
        skillClass: "p90",
        skillPercent: "90",
        skillName: "GatsbyJS"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "NuxtJS"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "NodeJS"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "NestJS"
    },
    {
        skillClass: "p85",
        skillPercent: "95",
        skillName: "MySQL"
    },
    {
        skillClass: "p85",
        skillPercent: "90",
        skillName: "Postgres"
    },
    {
        skillClass: "p85",
        skillPercent: "85",
        skillName: "MongoDB"
    }
];
const Skills = ()=>{
    return /*#__PURE__*/ jsx_runtime_.jsx(jsx_runtime_.Fragment, {
        children: skillsContent.map((val, i)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "col-6 col-md-3 mb-3 mb-sm-5",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        className: `c100 ${val.skillClass}`,
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                children: [
                                    val.skillPercent,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "slice",
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "bar"
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "fill"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("h6", {
                        className: "text-uppercase open-sans-font text-center mt-2 mt-sm-4",
                        children: val.skillName
                    })
                ]
            }, i))
    });
};
/* harmony default export */ const about_Skills = (Skills);

;// CONCATENATED MODULE: ./public/assets/img/hero/img-mobile.jpg
/* harmony default export */ const img_mobile = ({"src":"/_next/static/media/img-mobile.fb83fefe.jpg","height":300,"width":300,"blurDataURL":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAoKCgoKCgsMDAsPEA4QDxYUExMUFiIYGhgaGCIzICUgICUgMy03LCksNy1RQDg4QFFeT0pPXnFlZXGPiI+7u/sBCgoKCgoKCwwMCw8QDhAPFhQTExQWIhgaGBoYIjMgJSAgJSAzLTcsKSw3LVFAODhAUV5PSk9ecWVlcY+Ij7u7+//CABEIAAgACAMBIgACEQEDEQH/xAAnAAEBAAAAAAAAAAAAAAAAAAAABgEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEAMQAAAArQf/xAAXEAEAAwAAAAAAAAAAAAAAAAARACNC/9oACAEBAAE/ALHJP//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Af//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Af//Z","blurWidth":8,"blurHeight":8});
// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
;// CONCATENATED MODULE: ./src/components/about/index.jsx









const index = ()=>{
    return /*#__PURE__*/ jsx_runtime_.jsx("section", {
        className: "main-content ",
        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "row",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "col-xl-6 col-lg-5 col-12",
                            children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                className: "row",
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "col-12",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                            className: "text-uppercase custom-title mb-0 ft-wt-600",
                                            children: "personal infos"
                                        })
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "col-12 d-block d-sm-none",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                            src: img_mobile,
                                            className: "img-fluid main-img-mobile",
                                            alt: "about avatar"
                                        })
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "col-12",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx(about_PersonalInfo, {})
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "col-xl-6 col-lg-7 col-12 mt-5 mt-lg-0",
                            children: /*#__PURE__*/ jsx_runtime_.jsx(about_Achievements, {})
                        })
                    ]
                }),
                /*#__PURE__*/ jsx_runtime_.jsx("hr", {
                    className: "separator"
                }),
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "row",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "col-12",
                            children: /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                className: "text-uppercase pb-4 pb-sm-5 mb-3 mb-sm-0 text-start text-sm-center custom-title ft-wt-600",
                                children: "My Skills"
                            })
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx(about_Skills, {})
                    ]
                }),
                /*#__PURE__*/ jsx_runtime_.jsx("hr", {
                    className: "separator mt-1"
                })
            ]
        })
    });
};
/* harmony default export */ const about = (index);


/***/ }),

/***/ 4318:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ blog_Blog)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
// EXTERNAL MODULE: external "react-modal"
var external_react_modal_ = __webpack_require__(9931);
var external_react_modal_default = /*#__PURE__*/__webpack_require__.n(external_react_modal_);
// EXTERNAL MODULE: ./public/assets/img/cancel.svg
var cancel = __webpack_require__(4275);
;// CONCATENATED MODULE: ./public/assets/img/blog/quote.svg
/* harmony default export */ const quote = ({"src":"/_next/static/media/quote.11d91ddf.svg","height":349,"width":349});
// EXTERNAL MODULE: ./src/Context/ContextProvider.js + 7 modules
var ContextProvider = __webpack_require__(8443);
;// CONCATENATED MODULE: ./src/Hooks/UseData.js


const UseData = ()=>{
    return (0,external_react_.useContext)(ContextProvider/* MyContext */.I);
};
/* harmony default export */ const Hooks_UseData = (UseData);

// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
;// CONCATENATED MODULE: ./src/components/blog/Blog.jsx







const Blog = ()=>{
    const { singleData , isOpen , setIsOpen , blogsData , handleBlogsData  } = Hooks_UseData();
    const handleModle = (id)=>{
        handleBlogsData(id);
    };
    (0,external_react_.useEffect)(()=>{
        external_react_modal_default().setAppElement("#modal");
    }, []);
    return /*#__PURE__*/ jsx_runtime_.jsx(jsx_runtime_.Fragment, {
        children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
            className: "row",
            id: "modal",
            children: blogsData.map((item)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "col-12 col-md-6 col-lg-6 col-xl-4 mb-30",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
                            className: "post-container",
                            onClick: ()=>handleModle(item?.id),
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                    className: "post-thumb",
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "d-block position-relative overflow-hidden",
                                        children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                            src: item?.img,
                                            className: "img-fluid",
                                            alt: "item.title"
                                        })
                                    })
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                    className: "post-content",
                                    children: [
                                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                            className: "entry-header",
                                            children: /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                children: item?.title
                                            })
                                        }),
                                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                            className: "entry-content open-sans-font",
                                            children: /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                                children: item?.description1.slice(0, 100)
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx((external_react_modal_default()), {
                            isOpen: isOpen,
                            onRequestClose: ()=>setIsOpen(false),
                            contentLabel: "My dialog",
                            className: "custom-modal dark",
                            overlayClassName: "custom-overlay dark",
                            closeTimeoutMS: 500,
                            children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                children: [
                                    /*#__PURE__*/ jsx_runtime_.jsx("button", {
                                        className: "close-modal",
                                        onClick: ()=>setIsOpen(false),
                                        children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                            src: cancel/* default */.Z,
                                            alt: "close icon"
                                        })
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "box_inner blog-post",
                                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "title-section text-start text-sm-center",
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h1", {
                                                            children: [
                                                                "Post ",
                                                                /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                    children: "Details"
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                            className: "title-bg",
                                                            children: "posts"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "meta open-sans-font",
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                            children: [
                                                                /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                                    className: "fa fa-user"
                                                                }),
                                                                " ",
                                                                singleData.commentor
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                            className: "date",
                                                            children: [
                                                                /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                                    className: "fa fa-calendar"
                                                                }),
                                                                " ",
                                                                singleData.date
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("span", {
                                                            children: [
                                                                /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                                    className: "fa fa-tags"
                                                                }),
                                                                " ",
                                                                singleData.tag
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ jsx_runtime_.jsx("h1", {
                                                    children: singleData?.title
                                                }),
                                                /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                    src: singleData?.img,
                                                    className: "img-fluid",
                                                    alt: "Blog"
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "blog-excerpt open-sans-font pb-5",
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                                            children: singleData?.description1
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                            className: "quotebox",
                                                            children: [
                                                                /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                                    className: "icon",
                                                                    children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                                        src: quote,
                                                                        alt: "blog quote"
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                                                    children: singleData?.description2
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                                            children: singleData?.description3
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                                            children: singleData?.description4
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    })
                                ]
                            })
                        })
                    ]
                }, item.id))
        })
    });
};
/* harmony default export */ const blog_Blog = (Blog);


/***/ }),

/***/ 2179:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ hero_Hero)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
// EXTERNAL MODULE: external "react-modal"
var external_react_modal_ = __webpack_require__(9931);
var external_react_modal_default = /*#__PURE__*/__webpack_require__.n(external_react_modal_);
;// CONCATENATED MODULE: ./public/assets/img/hero/mobile-hero.png
/* harmony default export */ const mobile_hero = ({"src":"/_next/static/media/mobile-hero.00cda208.png","height":612,"width":612,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABCUlEQVR42i3KO0vDUAAG0C+vCyliG3Tq0CrB6rUxXVowFLoJjm6Cm5s/KZObiOjk4KJTIcTBQVApKsUhFCUm0UAe7U1i7NAzHw5zZT6jvvNunl9cGa8fDo4PD+wdtXECYCSM706pJMmW9fC85Y4ehdz3BDeZNVVVPXL94Frk6roZsEKJvidsm7ZJvp7ii5UszXMlDn2Tj6WqsdzQoOldUq1UUBYc+r0uWZElZNPY4Enk4a/IoTRUiCKBDA6enyCYOPPAwH++3Nth6CGaRoylvyA1GWSJsKjWRH1Ts7mxdUvfEtG6uTxT9jZWwQsinkKAtls/ux21jwUKYKi3Wtl+r5MBa0NgQIEB/gEcSm0eV69lEQAAAABJRU5ErkJggg==","blurWidth":8,"blurHeight":8});
// EXTERNAL MODULE: ./public/assets/img/cancel.svg
var cancel = __webpack_require__(4275);
// EXTERNAL MODULE: ./src/components/about/index.jsx + 6 modules
var about = __webpack_require__(9615);
// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
;// CONCATENATED MODULE: ./src/components/hero/Hero.jsx







const heroContent = {
    heroImage: "/assets/img/hero/hero1.jpg",
    heroMobileImage: mobile_hero,
    heroTitleName: "Blayne Nguyen",
    heroDesignation: "Full Stack Developer",
    heroDescriptions: `Full Stack & Front‑end Developer with 7+ years of hands-on experience designing, developing, and implementing applications and solutions using a range of technologies and programming languages. Seeking to leverage broad development experience and hands-on technical expertise in a challenging role as a Full-stack/Front-end Developer.`,
    heroBtn: "more about me"
};
const Hero = ()=>{
    const [isOpen, setIsOpen] = (0,external_react_.useState)(false);
    function toggleModalOne() {
        setIsOpen(!isOpen);
    }
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)(jsx_runtime_.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "row home-details-container align-items-center",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "col-lg-4 bg position-fixed d-none d-lg-block",
                        style: {
                            backgroundImage: `url(${heroContent.heroImage})`
                        }
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("div", {
                        className: "col-12 col-lg-8 offset-lg-4 home-details text-center text-lg-start",
                        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                    src: heroContent.heroMobileImage,
                                    className: "img-fluid main-img-mobile d-sm-block d-lg-none",
                                    alt: "hero man"
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h1", {
                                    className: "text-uppercase poppins-font",
                                    children: [
                                        "I'm",
                                        " ",
                                        heroContent.heroTitleName,
                                        ".",
                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                            children: heroContent.heroDesignation
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx("p", {
                                    className: "open-sans-font",
                                    children: heroContent.heroDescriptions
                                }),
                                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("button", {
                                    className: "button",
                                    onClick: toggleModalOne,
                                    children: [
                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                            className: "button-text",
                                            children: heroContent.heroBtn
                                        }),
                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                            className: "button-icon fa fa-arrow-right"
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx((external_react_modal_default()), {
                isOpen: isOpen,
                onRequestClose: toggleModalOne,
                contentLabel: "My dialog",
                className: "custom-modal dark hero",
                overlayClassName: "custom-overlay dark",
                closeTimeoutMS: 500,
                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("button", {
                            className: "close-modal",
                            onClick: toggleModalOne,
                            children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                src: cancel/* default */.Z,
                                alt: "close icon"
                            })
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "box_inner about",
                            children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                "data-aos": "fade-up",
                                "data-aos-duration": "1200",
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "title-section text-start text-sm-center",
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h1", {
                                                children: [
                                                    "ABOUT ",
                                                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                        children: "ME"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                className: "title-bg",
                                                children: "Resume"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ jsx_runtime_.jsx(about/* default */.Z, {})
                                ]
                            })
                        })
                    ]
                })
            })
        ]
    });
};
/* harmony default export */ const hero_Hero = (Hero);


/***/ }),

/***/ 5979:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ portfolio_Portfolio)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
// EXTERNAL MODULE: external "react-tabs"
var external_react_tabs_ = __webpack_require__(5973);
;// CONCATENATED MODULE: ./public/assets/img/portfolio/property-simple.png
/* harmony default export */ const property_simple = ({"src":"/_next/static/media/property-simple.22d49310.png","height":911,"width":1883,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAZ0lEQVR42gVAXQqCQBD+ZmYtAx88QR2xY3WA7iJE9SSK4IM/KKu7zo7Q81WFPj4k3UuIavfX9j3d5oEGb1CkGDa/MujqLkICwJW5AaQxZUzEXBQ5wPEIbIYENL+vHZqJqz+V3/ZpXE6YdTFDghefiAAAAABJRU5ErkJggg==","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/relatable.png
/* harmony default export */ const relatable = ({"src":"/_next/static/media/relatable.719e674d.png","height":904,"width":1833,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAT0lEQVR42jWJQQrAIAwE/f8nC2rpRQptTIwxmgahc1hmmRBrPx7yzSgRONWetoc55DozVTAzRrxLGdzcg6q+AEi0NiJD51we/OjGxX564w/lmFzA7yPsiwAAAABJRU5ErkJggg==","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/relational.png
/* harmony default export */ const relational = ({"src":"/_next/static/media/relational.a3920dda.png","height":875,"width":1903,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAaElEQVR42mO4fevuhL4ZrAxuaakVx46dOn7s1K2r165du8nw////KVPnMzAwpCaXfgODv//+AQVBEjdv3tm799CZMxd+/vz16+ev379+//v3DyTx/ft3oEIg4/27zy+ev/n08ev///8Bz69OXS0jHXsAAAAASUVORK5CYII=","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/matruecannabis.png
/* harmony default export */ const matruecannabis = ({"src":"/_next/static/media/matruecannabis.ff66b80c.png","height":906,"width":1887,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/ANyqQ96pLOCqMMydEMydEt6nItynNd2nJwDZqUzfr1DXoxjOuZLHt5Daqibks1Hjs0AA5Lhb7bsu57QA8ODD5du57cZB9c5G8MxTAOy9Se23APPar/f28vbx6fbeqPPMMPTORHsRPrTiKG3MAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/fauna.png
/* harmony default export */ const fauna = ({"src":"/_next/static/media/fauna.b55b4301.png","height":900,"width":1885,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAY0lEQVR42mOYOmXZrFkr5sxeuWD++vlzN86evWLWrOWd7YsY4CDIO9FcKxTB37T77vL1F2YvOrpg+fFpcw/MXnx05caLQEGGTz//f/j+/+2X/68//3v//f+bz/9fffz/+dd/ABYvOIY1OSLlAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/lemonade.png
/* harmony default export */ const lemonade = ({"src":"/_next/static/media/lemonade.5412860b.png","height":918,"width":1902,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAT0lEQVR42h2JWw6AIAzAuP89NeKyBCbBLezhsOlXW8I3qjqZU1ONnyIie5j1Cv0Cc0uYuSBirTWHP6/R9IjzOLIUIgKA3pqslY4xbgBE/AAwmFw1pBGyygAAAABJRU5ErkJggg==","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/directus.png
/* harmony default export */ const directus = ({"src":"/_next/static/media/directus.0a8a0c22.png","height":918,"width":1789,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/AK+u7ba09LGu9bWz9Kqm7bSw8MO+8bav7wD09/nf4urc3+jj5uzg5Oz////0+Pv09/kA7fD319jx4+fv5uXywqjtxbr0zsLu8fX4APj5/PX3/fb3/Pf6+/Pp89i35/Hq9PT3+wm2VMT/tPntAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/angular-buybackboss.png
/* harmony default export */ const angular_buybackboss = ({"src":"/_next/static/media/angular-buybackboss.1595679f.png","height":914,"width":1900,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAbUlEQVR42g3GOwqEMBAA0Fx477Dusv1eQRHsLb2FouAPUvgFEzMziRptoq96TAqJiESEWqMxAEAAloh5b6+qG+ccDiN1/ZNFSN8P2OvzS+LogFkKtQogpcL/lz1qzqeeW63McW722o1ui7TMsxst6VD4JDGSQAAAAABJRU5ErkJggg==","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/angular-davita.png
/* harmony default export */ const angular_davita = ({"src":"/_next/static/media/angular-davita.deef90c2.png","height":900,"width":1852,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/APr6+t/f4ePj497e397c3NTT1NPS0vz8+wDt7e2GiIp4eXo3My1cRz9+aWKEfm7t7OoA8PHzcoKjWW6Wfoabk5irnKS+hZKy7e7xAPX199/i6NXX3ePl6urs8Nrd5d/i6fX198MaR45b2H/0AAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/angular-medicalshipment.png
/* harmony default export */ const angular_medicalshipment = ({"src":"/_next/static/media/angular-medicalshipment.189ae6e0.png","height":911,"width":1832,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/AGxufnd6g32BipSYm6Olo4yHhXtzdJKVkAAuMQA9PQBSWDNncE9pbD52dUeJiVeZmWoA7+/u7Ozr6uvq7O3s6uvs7O3t9fXx9fTzAPv7/Pr6+vXz9Pn5+vr5+vX19vr5+/H38KWTQmrHTgNUAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/angular-mchomesrealty.png
/* harmony default export */ const angular_mchomesrealty = ({"src":"/_next/static/media/angular-mchomesrealty.327af0bb.png","height":911,"width":1900,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/ANXCvsa5uL24t8G9u7m4t7K0t8rIwd3ZzQC0iH2diZKwrbO/r6/KwLyvssKpmavNrpUAoIyIoZGUk4aHj3p9moeKk4OGjn6Eo5GUANe8tMy6tqafnZ6ZmKuoqpqam6uppM/JwM1cP6CXGwCEAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/angular-estatesales.png
/* harmony default export */ const angular_estatesales = ({"src":"/_next/static/media/angular-estatesales.2aadeb55.png","height":915,"width":1895,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42mOoLCuvLi9NT0xOSsoMCYtRVDFOTMqorG5kCPZyD/BwjQ4LaaxrqK6q9nDzjI+LLy6tZIjNbCzOa22t6E3Oay2qnlpUNSE9ryU5p5nh+7cfL98+OXljw73HFy/f/rDl7I9HL77++P4VAAoWMr+x+1mgAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/vue-designs.png
/* harmony default export */ const vue_designs = ({"src":"/_next/static/media/vue-designs.79bc3b01.png","height":919,"width":1885,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAbklEQVR42mNwcYsyNvUzMPRWNQiwcQu38oxKz69KyChmAAHhUPvwVkeP9AUXLm1/9qSgpw8keP7cpa27jvTPXr9148bLn79efP362K69Z89fYfj////3z/+ePfz07MXnVy8+Pnn8/MPHL////wcAS+c5MMlyMr4AAAAASUVORK5CYII=","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/vue-costcertified.png
/* harmony default export */ const vue_costcertified = ({"src":"/_next/static/media/vue-costcertified.291e3ea1.png","height":902,"width":1917,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAX0lEQVR42h2JuxJAMBAA8/t6v6JSqXyERmHEHULc5Uwy5xF2Zptdc388KSWig7Ny6KU5Geecqu7eA8yjnYg4VxExiACAzGTHDqcuxRh+8sB5We3QN1XR1iX7Tc4zhPACzZtZQzMDU/kAAAAASUVORK5CYII=","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/vue-monseytrails.png
/* harmony default export */ const vue_monseytrails = ({"src":"/_next/static/media/vue-monseytrails.0dcec990.png","height":914,"width":1885,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/AJycnpeam6SmrJCXpJyfpJ2cmoCEjzQ+UwCKi4/r6urb3eLS2ehzd4B6eXiRkZE0NDAAm5ue2Nzm1Nzt4+TlhYSCj4+Qm5yeNTU5AAAAOQAccRhgqwAAXA8cSwAAMwAAMjU/Y92dL33jy9m9AAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/vue-bakerbookhouse.png
/* harmony default export */ const vue_bakerbookhouse = ({"src":"/_next/static/media/vue-bakerbookhouse.87b42b95.png","height":887,"width":1767,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/AO719Ofq6eXn5ubq6Onv7+Hs7N7q6eHi3wDN5ePV6OXa7urX6ujX6+exs6qYnJWmloYA/v/+7vDu2tLL4eLVyc3L2dbN8O7i+/n5AP///+7r7sm8v+Db0sbFydze3fn89////047U2xhAvxQAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./public/assets/img/portfolio/vue-maceys.png
/* harmony default export */ const vue_maceys = ({"src":"/_next/static/media/vue-maceys.b3359cc3.png","height":913,"width":1897,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAIAAAA8r+mnAAAAb0lEQVR42gFkAJv/AF1uf56gpm1ma0M/S4F8fauEg5VUZJB3fACDcGWch3q2dV2idGN1XEaSaFGdblqthncAm4h9wZ+XsGVevX95qo2AloBusKOaqXt8AJKdpYiOlo2Woc3MzLbBydHMxNnUyNHQz2OqNVMLKmEOAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":4});
;// CONCATENATED MODULE: ./src/components/portfolio/portfolioData.js

















const PortfolioData = [
    {
        id: 1,
        type: "React/Node Project",
        image: property_simple,
        tag: [
            "react",
            "node"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "PropertySimple",
                language: "React, HTML, CSS, Javascript, NodeJS, MySQL",
                preview: "www.propertysimple.com",
                link: "https://www.propertysimple.com"
            }
        ]
    },
    {
        id: 2,
        type: "React/Python project",
        image: relatable,
        tag: [
            "react",
            "python"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Relatable",
                client: "Relatable",
                language: "React, Python, Go, Postgres, AWS",
                preview: "relatable.io(Marketing Webiste)",
                link: "https://relatable.io/"
            }
        ]
    },
    {
        id: 3,
        type: "React/Python project",
        image: relational,
        tag: [
            "react",
            "python"
        ],
        delayAnimation: "200",
        modalDetails: [
            {
                project: "Website",
                client: "RelationalAI",
                language: "React, Python, Postgres, AWS",
                preview: "relational.ai",
                link: "https://relational.ai/"
            }
        ]
    },
    {
        id: 4,
        type: "React project",
        image: matruecannabis,
        tag: [
            "react"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "MATrueCannabis",
                language: "React, Bootstrap, Firebase",
                preview: "matruecannabis.com",
                link: "https://matruecannabis.com/en"
            }
        ]
    },
    {
        id: 5,
        type: "React/Node project",
        image: fauna,
        tag: [
            "react",
            "node"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Web Application",
                client: "Fauna",
                language: "React, NodeJS, Contentful",
                preview: "fauna.com",
                link: "https://fauna.com/"
            }
        ]
    },
    {
        id: 6,
        type: "React/Node project",
        image: lemonade,
        tag: [
            "react",
            "node"
        ],
        delayAnimation: "200",
        modalDetails: [
            {
                project: "Website",
                client: "Lemonade",
                language: "React, Node, AWS",
                preview: "www.lemonade.com",
                link: "https://www.lemonade.com/"
            }
        ]
    },
    {
        id: 7,
        type: "React/Python project",
        image: directus,
        tag: [
            "react",
            "python"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "Facebook",
                language: "React, Python, AWS, MySQL",
                preview: "directus.io",
                link: "https://directus.io/"
            }
        ]
    },
    {
        id: 8,
        type: "Angular/Wordpress project",
        image: angular_buybackboss,
        tag: [
            "angular",
            "wordpress"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Website",
                client: "Buybackboss",
                language: "Angular12, Bootstrap, Wordpress, jQuery, MySQL",
                preview: "buybackboss.com",
                link: "https://buybackboss.com/"
            }
        ]
    },
    {
        id: 9,
        type: "Angular/Node project",
        image: angular_davita,
        tag: [
            "angular",
            "node"
        ],
        delayAnimation: "200",
        modalDetails: [
            {
                project: "Website",
                client: "Davita",
                language: "Angular8, NodeJS, MongDB, Azure",
                preview: "www.davita.com",
                link: "https://www.davita.com/"
            }
        ]
    },
    {
        id: 10,
        type: "Angular/Python project",
        image: angular_medicalshipment,
        tag: [
            "angular",
            "python"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "MedicalShipment",
                language: "Angular7, Python, Postgres, Azure",
                preview: "www.davita.com",
                link: "https://www.medicalshipment.com/"
            }
        ]
    },
    {
        id: 11,
        type: "Angular/Node project",
        image: angular_mchomesrealty,
        tag: [
            "angular",
            "node"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Website",
                client: "MCHomesRealty",
                language: "Angular11, Node, MySQL, AWS",
                preview: "mchomesrealty.com",
                link: "https://mchomesrealty.com/"
            }
        ]
    },
    {
        id: 12,
        type: "Angular/Python project",
        image: angular_estatesales,
        tag: [
            "angular",
            "python"
        ],
        delayAnimation: "200",
        modalDetails: [
            {
                project: "Website",
                client: "EstateSales",
                language: "Angular12, Python, MySQL, Azure",
                preview: "www.estatesales.net",
                link: "https://www.estatesales.net/"
            }
        ]
    },
    {
        id: 13,
        type: "Vue/Node project",
        image: vue_designs,
        tag: [
            "vue",
            "node"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "Designs",
                language: "Vue, Node, MySQL, AWS",
                preview: "designs.com",
                link: "https://designs.com/"
            }
        ]
    },
    {
        id: 14,
        type: "Vue project",
        image: vue_costcertified,
        tag: [
            "vue"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Website",
                client: "CostCertified",
                language: "Vue, Contentful",
                preview: "costcertified.com",
                link: "https://costcertified.com/"
            }
        ]
    },
    {
        id: 15,
        type: "Vue/Laravel project",
        image: vue_monseytrails,
        tag: [
            "vue",
            "laravel"
        ],
        delayAnimation: "200",
        modalDetails: [
            {
                project: "Website",
                client: "Monsey Trails",
                language: "Vue, PHP, Laravel, MySQL",
                preview: "www.monseytrails.com",
                link: "https://www.monseytrails.com/"
            }
        ]
    },
    {
        id: 16,
        type: "Vue/Node project",
        image: vue_bakerbookhouse,
        tag: [
            "vue",
            "node"
        ],
        delayAnimation: "0",
        modalDetails: [
            {
                project: "Website",
                client: "Baker Book House",
                language: "Vue, Vuetify, NuxtJS, Node, MySQL, Azure",
                preview: "bakerbookhouse.com",
                link: "https://bakerbookhouse.com"
            }
        ]
    },
    {
        id: 17,
        type: "Vue/Node project",
        image: vue_maceys,
        tag: [
            "vue",
            "node"
        ],
        delayAnimation: "100",
        modalDetails: [
            {
                project: "Website",
                client: "Maceys",
                language: "Vue, NuxtJS, Node, MongoDB, AWS",
                preview: "www.maceys.com",
                link: "https://www.maceys.com/"
            }
        ]
    }
];
/* harmony default export */ const portfolioData = (PortfolioData);

// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
// EXTERNAL MODULE: ./public/assets/img/cancel.svg
var cancel = __webpack_require__(4275);
;// CONCATENATED MODULE: ./src/components/portfolio/modal/modal-by-id/ModalOne.jsx





const ModalOne = ({ modalId , setGetModal  })=>{
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "modal_portfolio ",
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "modal__outside",
                onClick: ()=>setGetModal(false)
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {}),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "modal__content",
                children: portfolioData.filter((item)=>item.id === modalId).map((item)=>{
                    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                        "data-aos": "fade",
                        children: [
                            /*#__PURE__*/ jsx_runtime_.jsx("h2", {
                                className: "heading mb-2",
                                children: item.type
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                className: "modal__details",
                                children: item.modalDetails.map((details, i)=>{
                                    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                        className: "row open-sans-font",
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                className: "col-12 col-sm-6 mb-2",
                                                children: [
                                                    /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                        className: "fa fa-file-text-o pr-2"
                                                    }),
                                                    "Project:",
                                                    " ",
                                                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                        className: "ft-wt-600 uppercase",
                                                        children: details.project
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                className: "col-12 col-sm-6 mb-2",
                                                children: [
                                                    /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                        className: "fa fa-user-o pr-2"
                                                    }),
                                                    "Client :",
                                                    " ",
                                                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                        className: "ft-wt-600 uppercase",
                                                        children: details.client
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                className: "col-12 col-sm-6 mb-2",
                                                children: [
                                                    /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                        className: "fa fa-code pr-2"
                                                    }),
                                                    "Tech :",
                                                    " ",
                                                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                        className: "ft-wt-600 uppercase",
                                                        children: details.language
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                className: "col-12 col-sm-6 mb-2",
                                                children: [
                                                    /*#__PURE__*/ jsx_runtime_.jsx("i", {
                                                        className: "fa fa-external-link pr-2"
                                                    }),
                                                    "Preview :",
                                                    " ",
                                                    /*#__PURE__*/ jsx_runtime_.jsx("a", {
                                                        className: "preview-link",
                                                        target: "_blank",
                                                        rel: "noopener noreferrer nofollow",
                                                        href: details.link,
                                                        children: details.preview
                                                    })
                                                ]
                                            })
                                        ]
                                    }, i);
                                })
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("figure", {
                                className: "modal__img",
                                children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                    src: item.image,
                                    alt: "portfolio project demo"
                                })
                            }),
                            /*#__PURE__*/ jsx_runtime_.jsx("button", {
                                className: "close-modal",
                                onClick: ()=>setGetModal(false),
                                children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                    src: cancel/* default */.Z,
                                    alt: "portfolio project demo"
                                })
                            })
                        ]
                    }, item.id);
                })
            })
        ]
    });
};
/* harmony default export */ const modal_by_id_ModalOne = (ModalOne);

;// CONCATENATED MODULE: ./src/components/portfolio/modal/ModalMain.jsx



const ModalMain = ({ modalId , setGetModal  })=>{
    return /*#__PURE__*/ jsx_runtime_.jsx(modal_by_id_ModalOne, {
        modalId: modalId,
        setGetModal: setGetModal
    });
};
/* harmony default export */ const modal_ModalMain = (ModalMain);

;// CONCATENATED MODULE: ./src/components/portfolio/Portfolio.jsx






const Portfolio = ()=>{
    const [getModal, setGetModal] = (0,external_react_.useState)(false);
    const [modalId, setModalId] = (0,external_react_.useState)(1);
    const handleModal = (id)=>{
        setGetModal(true);
        setModalId(id);
    };
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)(jsx_runtime_.Fragment, {
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "portfolio-main",
                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)(external_react_tabs_.Tabs, {
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)(external_react_tabs_.TabList, {
                            className: "portfolio-tab-list",
                            "data-aos": "fade-up",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "ALL"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "REACT"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "ANGULAR"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "VUE"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "NODE"
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.Tab, {
                                    children: "PYTHON"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.filter((item)=>item.tag.includes("react")).map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.filter((item)=>item.tag.includes("angular")).map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.filter((item)=>item.tag.includes("vue")).map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.filter((item)=>item.tag.includes("node")).map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                }),
                                /*#__PURE__*/ jsx_runtime_.jsx(external_react_tabs_.TabPanel, {
                                    children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                        className: "tab-container",
                                        children: portfolioData.filter((item)=>item.tag.includes("python")).map((item)=>{
                                            const { id , type , image , delayAnimation  } = item;
                                            return /*#__PURE__*/ jsx_runtime_.jsx("div", {
                                                "data-aos": "fade-right",
                                                "data-aos-delay": delayAnimation,
                                                children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                                                    className: "tab-content",
                                                    onClick: ()=>handleModal(id),
                                                    children: [
                                                        /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                                                            src: image,
                                                            alt: "portfolio project demo"
                                                        }),
                                                        /*#__PURE__*/ jsx_runtime_.jsx("h3", {
                                                            children: /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                                                className: "conent-title",
                                                                children: type
                                                            })
                                                        })
                                                    ]
                                                })
                                            }, id);
                                        })
                                    })
                                })
                            ]
                        })
                    ]
                })
            }),
            getModal && /*#__PURE__*/ jsx_runtime_.jsx(modal_ModalMain, {
                modalId: modalId,
                setGetModal: setGetModal
            }),
            " "
        ]
    });
};
/* harmony default export */ const portfolio_Portfolio = (Portfolio);


/***/ }),

/***/ 1281:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ switch_SwitchDark)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
;// CONCATENATED MODULE: ./public/assets/img/sun.png
/* harmony default export */ const sun = ({"src":"/_next/static/media/sun.e8a19ea6.png","height":24,"width":24,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAASklEQVR42l2NwQ2AMAzEHB4VI5SVskI3yMrtLmCJRxFyHvFJl8BBACkQmlM0LmmUBpwMlgw3IOnKLcstv8HEYFfmW9lHu1oE/7cPkP0RT+u5jqgAAAAASUVORK5CYII=","blurWidth":8,"blurHeight":8});
;// CONCATENATED MODULE: ./utils/theme.js
function handleSwitchValue(value) {
    if (value) {
        localStorage.setItem("theme-color", "dark");
        document.querySelector("body").classList.add("dark");
        document.querySelector("body").classList.remove("light");
    } else {
        localStorage.setItem("theme-color", "light");
        document.querySelector("body").classList.add("light");
        document.querySelector("body").classList.remove("dark");
    }
}
/* harmony default export */ const theme = (handleSwitchValue);

;// CONCATENATED MODULE: ./src/components/switch/SwitchDark.jsx





const SwitchDark = ()=>{
    const [isDark, setIsDark] = (0,external_react_.useState)(false);
    const handleLabelClick = ()=>{
        if (isDark) {
            theme(true);
            setIsDark(false);
        } else {
            theme(false);
            setIsDark(true);
        }
    };
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("label", {
        className: `theme-switcher-label d-flex  ${isDark ? "active" : ""}`,
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("input", {
                type: "checkbox",
                onClick: handleLabelClick,
                className: "theme-switcher"
            }),
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                className: "switch-handle",
                children: [
                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                        className: "light-text",
                        children: /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                            src: sun,
                            alt: "swicher",
                            className: "filter_1",
                            priority: true
                        })
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("span", {
                        className: "dark-text",
                        children: /*#__PURE__*/ jsx_runtime_.jsx("i", {
                            className: "fa fa-moon-o",
                            "aria-hidden": "true"
                        })
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const switch_SwitchDark = (SwitchDark);


/***/ }),

/***/ 5532:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_toastify__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3590);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([react_toastify__WEBPACK_IMPORTED_MODULE_2__]);
react_toastify__WEBPACK_IMPORTED_MODULE_2__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];



const Wrapper = ({ children  })=>{
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            children,
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(react_toastify__WEBPACK_IMPORTED_MODULE_2__.ToastContainer, {})
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Wrapper);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 8819:
/***/ (() => {



/***/ })

};
;