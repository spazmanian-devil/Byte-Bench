
<!-- LOD BRANDING: BEGIN -->

<p align="center">
  <img src="public/branding/lod-mascot.png"
       alt="Legion of Defense gold and purple winged padlock mascot"
       width="300">
</p>

<h1 align="center">Byte-Bench</h1>

<p align="center">
  <strong>Learn. Apply. Advance.</strong>
</p>

<p align="center">
  Five minds. One mission. A legacy beyond the classroom.
</p>

<!-- LOD BRANDING: END -->

An interactive, retro, 8-bit, isometric PC-building and cybersecurity training simulator.

**[Play Byte-Bench in your browser](https://spazmanian-devil.github.io/Byte-Bench/)**

## Table of Contents

- [Project Overview](#project-overview)
- [Learning Objectives](#learning-objectives)
- [How to Play](#how-to-play)
- [Training Levels](#training-levels)
- [Workshop Controls](#workshop-controls)
- [Key Features](#key-features)
- [Digital Companion Guide](#digital-companion-guide)
- [Canadian Career Pathways](#canadian-career-pathways)
- [Technology Stack](#technology-stack)
- [Run Locally](#run-locally)
- [Build for Deployment](#build-for-deployment)
- [Project Files](#project-files)
- [Quality Assurance and Testing](#quality-assurance-and-testing)
- [Accessibility](#accessibility)
- [Development Status](#development-status)
- [Future Enhancements](#future-enhancements)
- [Contributors and Acknowledgments](#contributors-and-acknowledgments)
- [Third-Party Credits](#third-party-credits)

## Project Overview

Byte-Bench is an educational cybersecurity capstone project developed by the Legion of Defense team at National University.

The project combines an interactive 3D workshop with foundational computer hardware, PC assembly, troubleshooting and cybersecurity training.

Players build a desktop computer from individual components, connect its peripherals and use the assembled computer to begin the training game.

The project is designed to help bridge the gap between academic learning and practical technical readiness through interactive activities, knowledge checks and simulated challenges.

Developed in support of the Canada Security Collective project initiative in Edmonton, Alberta, Canada, facilitated through Riipen and National University.

## Learning Objectives

Players will learn to:

- Identify common computer hardware components and their functions.
- Understand foundational PC assembly and system setup.
- Recognize the importance of cooling and proper airflow.
- Apply basic hardware safety and troubleshooting concepts.
- Practice system verification using simulated UEFI checks.
- Evaluate simulated cybersecurity incidents.
- Select appropriate diagnostic and response actions.
- Explore potential Canadian IT and cybersecurity career pathways.

## How to Play

1. Click a component to identify it. Use **Find** if you need help locating the next part.
2. Follow the workbench prompts to install the CPU, RAM, storage, cooling system, power supply, GPU and cables.
3. Connect the peripherals and power on the computer.
4. Complete the three training levels.
5. Open the clipboard on the left bench to review your answers by section and flip between completed levels.

## Training Levels

| Level | Focus | What You Practice |
| --- | --- | --- |
| 1 | PC Assembly | Match parts to sockets, connect peripherals, verify wireless connectivity and inspect the assembled PC during the UEFI checklist. |
| 2 | Troubleshooting | Investigate hardware symptoms, select a repair and verify that the system works. |
| 3 | Cybersecurity | Use simulated diagnostic tools to evaluate security incidents and choose a response. |

## Workshop Controls

| Action | Control |
| --- | --- |
| Select or inspect | Left click |
| Move the camera | WASD or drag |
| Rotate the view | Q / E |
| Zoom | Mouse wheel or + / - buttons |
| Return to the room | Esc or Room |
| Change music | Workshop radio menu |

## Key Features

- Interactive 3D computer assembly workshop.
- Progressive training activities.
- Point-based scoring and progression.
- Hardware learning and review resources.
- Knowledge checks and assessments.
- Simulated BIOS/UEFI verification.
- Hardware troubleshooting challenges.
- Simulated cybersecurity incident evaluation.
- Clipboard-based assessment review.
- Sound effects and optional background audio.

## Digital Companion Guide

The Parts of a Computer companion guide provides supplementary learning material to reinforce hardware identification, component functions and foundational technical concepts.

**[View the Digital Companion Guide](https://canva.link/to185kc0aply4ky)**

The companion guide is maintained separately from the core game to support future content revisions and instructional use.

## Canadian Career Pathways

### You Finished School. Now What?

Byte-Bench introduces foundational competencies that can support further exploration of information technology and cybersecurity careers in Canada.

The following pathways illustrate potential connections between the game's learning activities and professional development opportunities.

| Career Pathway | Foundational Skills | Potential Further Learning |
| --- | --- | --- |
| IT Support / Hardware Technician | Hardware identification, assembly and troubleshooting | CompTIA A+ |
| Network Support | Connectivity and network troubleshooting | CompTIA Network+ or Cisco CCNA |
| Systems Administration | System configuration and verification | Linux or Microsoft credentials |
| Cybersecurity / SOC Analyst | Security awareness and incident evaluation | CompTIA Security+ and practical security training |
| Incident Response | Diagnostic reasoning and response selection | Further security training and relevant experience |

### Canadian Career Exploration Resources

- Government of Canada Job Bank: https://www.jobbank.gc.ca/
- Alberta ALIS: https://alis.alberta.ca/
- Canadian Centre for Cyber Security: https://www.cyber.gc.ca/en

These resources support occupational research, career planning and professional development.

Completion of Byte-Bench does not constitute professional certification, accreditation or qualification for employment. Occupational requirements vary by employer, location, experience and education.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Three.js
- Vite
- SVG graphics
- Web Audio API
- Node.js and npm
- GitHub and GitHub Pages

## Run Locally

Install Node.js 22.12 or later with npm.

Clone the repository:

```sh
git clone https://github.com/spazmanian-devil/Byte-Bench.git
cd Byte-Bench
```

Open the folder containing `package.json` in VS Code.

In the terminal, run the following commands one at a time:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

Press Ctrl+C to stop the server.

On Windows, use Command Prompt if PowerShell blocks npm scripts.

## Build for Deployment

```sh
npm run build
npm run preview
```

The production build is located in `dist/`.

The preview command serves the production build locally.

The publicly hosted prototype is available at:

https://spazmanian-devil.github.io/Byte-Bench/

## Project Files

| File or Directory | Purpose |
| --- | --- |
| `main.js` | Three.js workshop, PC assembly, camera, music and clipboard reports |
| `training.html` | Training levels, questions, scoring and feedback |
| `style.css` | Workshop interface and report styling |
| `index.html` | Application entry point |
| `public/` | Public assets and third-party license notices |
| `public/branding/` | Modular Legion of Defense branding assets |
| `package.json` | Project dependencies and build scripts |
| `.github/workflows/` | Repository automation and deployment workflows |

## Quality Assurance and Testing

Recommended validation activities include:

- Component identification and placement.
- Game progression and level transitions.
- Scoring, quizzes and assessments.
- Hardware troubleshooting scenarios.
- Cybersecurity training scenarios.
- Clipboard reports and feedback.
- Browser compatibility.
- Audio and navigation controls.
- Documentation links and image rendering.
- Accessibility evaluation.
- Production deployment verification.

Testing results, known limitations and outstanding defects should be documented as part of the final product handoff.

## Accessibility

The project recognizes the importance of inclusive and accessible learning experiences.

WCAG 2.2 serves as a reference for accessibility evaluation and future improvements.

Accessibility considerations include:

- Descriptive alternative text for documentation images.
- Clear instructions and navigation.
- Readable educational content.
- Keyboard interaction where supported.
- Learner-controlled audio.
- Supplementary learning resources.

WCAG reference:

https://www.w3.org/TR/WCAG22/

Full WCAG 2.2 conformance has not been established.

## Development Status

Byte-Bench is an academic capstone prototype.

Development, integration, content review, quality assurance and accessibility evaluation are ongoing.

The application is intended for educational demonstration and foundational technical learning.

## Future Enhancements

Potential enhancements include:

- Expanded hardware and troubleshooting scenarios.
- Additional cybersecurity training activities.
- Enhanced accessibility and keyboard navigation.
- Expanded Canadian career development resources.
- Additional assessments and instructor resources.
- Learning management system integration.
- Further usability and compatibility testing.

## Contributors and Acknowledgments

### Developed by Legion of Defense

- David Casey
- Marilyn Villafane Pena
- Alycia Rangel
- Linda Rodriguez
- Rylee Sprabary

### Academic Institution

National University

Cybersecurity Capstone Project

CYB499A / CYB499B / CYB499C

### Project Facilitation

Riipen

### Project Sponsor

Canada Security Collective

Edmonton, Alberta, Canada

This project represents the collaborative academic efforts of the Legion of Defense capstone team.


## Third-Party Credits

### Original Training Game

Byte-Bench integrates the 3D workshop with the
Legion of Defense team's original PC Builder
training game.

- PC Builder: https://alycia614.github.io/PC-builder/

### Development Technologies

- Three.js: https://threejs.org/
- Vite: https://vite.dev/
- Node.js: https://nodejs.org/

### Educational Content and Design

- Canva: https://www.canva.com/

Canva was used to develop the Parts of a Computer
digital companion guide and supporting educational
visuals.

### Repository and Hosting

- GitHub: https://github.com/
- GitHub Pages: https://pages.github.com/

### Licensing and Attribution

Third-party software license notices are included
in the `public/` directory.

Third-party software, platforms and design assets
remain subject to their respective licensing terms.

Acknowledgment of these technologies and platforms
does not imply affiliation, sponsorship or endorsement.

---

<p align="center">
  <strong>Legion of Defense</strong>
</p>

<p align="center">
  Five minds. One mission. A legacy beyond the classroom.
</p>
