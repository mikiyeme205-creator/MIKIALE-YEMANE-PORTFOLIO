Mikiale Yemane — Personal Portfolio
A responsive multi-page portfolio website for an Information Systems student at Mekelle University.
Pages
index.html — Home page and featured work
about.html — Academic background and interests
skills.html — Technical skills and self-assessed progress
projects.html — Academic and personal project samples
contact.html — Contact information and front-end form validation
Technologies
HTML5
CSS3 (one shared external stylesheet)
Bootstrap 5.3.3
Bootstrap Icons
JavaScript
Project structure
Mikiale-Yemane-portfolio/
├── index.html
├── about.html
├── skills.html
├── projects.html
├── contact.html
├── Css/
│   └── style.css
├── Js/
│   └── script.js
└── Images/
    ├── profile.jpg
    ├── MH.jpg
    ├── DCA.jpg
    └── wdp.jpg
Shared CSS
All five HTML pages link to the same file:
<link rel="stylesheet" href="Css/style.css">
There are no page-specific inline style blocks. Shared styling is maintained in Css/style.css.
Technical skills
Python — 50%
HTML & CSS — 60%
Web Design — 40%
Marketing — 45%
These percentages are personal estimates of current learning progress, not formal test scores or certifications.
Interactive feature
The home page displays a greeting based on the visitor's local time (morning, afternoon or evening). JavaScript also updates the footer year and validates the contact form in the browser.
Contact form note: the current form performs front-end validation only. It does not send or store messages. Visitors can use the direct email link.
Deployment
The site can be deployed as a static website on Netlify. Set the publish directory to . and leave the build command blank.
