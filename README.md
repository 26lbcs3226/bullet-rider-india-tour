# BULLET RIDER: INDIA TOUR — playable prototype

A lightweight browser-based 3D motorcycle riding prototype built with Three.js and Vite. The motorcycle, rider, road, dunes, rocks, shrubs, clouds, lighting and HUD are generated in code (no large external 3D assets).

## Run locally
1. Install **Node.js 20 or newer**.
2. Extract this project folder.
3. Open a terminal in the folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually `http://localhost:5173`).

For a production build:
```bash
npm run build
npm run preview
```

## Controls
- **W / Arrow Up** — accelerate
- **S / Arrow Down** — brake
- **A / Arrow Left** — steer left
- **D / Arrow Right** — steer right
- **Space** — handbrake
- **C** or **CAM button** — switch third-person / first-person camera
- **RESTART** — reset the ride
- **Mobile** — on-screen left/right, brake and accelerate controls

## Prototype notes
- Engine audio is synthesized with Web Audio after the first acceleration input; browser audio policies require a user gesture.
- The motorcycle is a procedural Bullet-inspired model, not an officially licensed Royal Enfield asset.
- This is the first playable driving slice. It focuses on riding feel, camera, environment and controls; race opponents, traffic, missions, collision systems and progression can be layered on next.
