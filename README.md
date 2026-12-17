# Byte-Bench
An interactive, retro, 8-bit, isometric PC-building and cybersecurity training simulator

[Play Byte Bench in your browser](https://spazmanian-devil.github.io/Byte-Bench/)

Byte Bench is a cybersecurity capstone project that teaches PC assembly and troubleshooting in a retro 3D workshop. Build a desktop from individual components, connect its peripherals, then use the computer you built to start the training game.

## How to play

1. Click a component to identify it. Use **Find** if you need help locating the next part.
2. Follow the workbench prompts to install the CPU, RAM, storage, cooling system, power supply, GPU and cables.
3. Connect the peripherals and power on the computer.
4. Complete the three training levels. Open the clipboard on the left bench to review your answers by section and flip between completed levels.

| Level | What you practice |
| --- | --- |
| 1 | Match parts to sockets, connect peripherals, verify wireless connectivity and inspect the assembled PC during the UEFI checklist. |
| 2 | Investigate hardware symptoms, select a repair and verify that the system works. |
| 3 | Use simulated diagnostic tools to evaluate security incidents and choose a response. |

## Workshop controls

| Action | Control |
| --- | --- |
| Select or inspect | Left click |
| Move the camera | WASD or drag |
| Rotate the view | Q / E |
| Zoom | Mouse wheel or + / − buttons |
| Return to the room | Esc or Room |
| Change music | Workshop radio menu |

## Run locally

Install Node.js 22.12 or later with npm. Open the folder containing `package.json` in VS Code. In the terminal, run the following commands one at a time.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Press Ctrl+C to stop the server. On Windows, use Command Prompt if PowerShell blocks npm scripts.

## Build for deployment

```sh
npm run build
npm run preview
```

The production build is in `dist/`. The preview command serves that build locally.

## Project files

| File | Purpose |
| --- | --- |
| `main.js` | Three.js workshop, PC assembly, camera, music and clipboard reports |
| `training.html` | Training levels, questions, scoring and feedback |
| `style.css` | Workshop interface and report styling |
| `index.html` | Application entry point |

## Credits

Byte Bench combines the 3D workshop with the team's [PC Builder training game](https://alycia614.github.io/PC-builder/). It uses [Three.js](https://threejs.org/) and [Vite](https://vite.dev/). Third-party license notices are included in the `public/` folder.
