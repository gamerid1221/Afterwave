# Afterwave

Phase 8 local testing. See the [acceptance guide](docs/ACCEPTANCE.md). Use Node 22.16 or newer with npm. Run `npm ci` then `npm run dev -- --host 127.0.0.1` and open the printed URL in a desktop WebGL2 browser.

Choose a track using the thumbnails or arrow keys and pick 300, 500 or 1,000 metres before selecting Ride Track. Each course and distance has its own best ghost. The race clock starts after the countdown. Escape pauses or resumes. Settings controls ghost visibility and the large style awards. Run `node menu-test.mjs` with Vite on port 5173 to test the menu flow.

Carve left with A for about half a second. Hold Shift as you switch to D. Release Shift when prompted, keeping D down to climb. Tap Space when the crest prompt appears. Tap A in the air to queue a left turn after touchdown. R resets the ride.

Run `npm test` for fixed-step simulation checks and `npm run build` for type checking and production build. With the server on port 5173 and Playwright Chromium installed (`npx playwright install chromium --only-shell`), run `node capture.mjs` to refresh review screenshots with scripted keyboard input and controlled frame timing.

See [the design and roadmap](docs/AFTERWAVE.md). The wave alternates between open faces and curling barrels. The overhead sheet is visual and fades near the crest for jump visibility. Pumping rewards left-to-right turns on this right-hand face. The edges stop sideways travel. Choose your direction before takeoff. Flight is locked. The latest A or D tap queues a short turn on landing. Release to glide out of a full turn over about a second. Steer the other way to cut the glide short. Steer back manually. One 500 m practice course.

## One-jump combos

Hold J to spin continuously at 600° per second. Release to hold your angle, then press again to add rotation. Base points interpolate between 180° (100) and 360° (250), starting at 45°. Hold K for continuous flips at 600° per second (400 per full turn), release to freeze the angle and press again to resume. Use L for a grab (150).  Hold L to keep the grab until release or touchdown. It scores once after 0.28 seconds. Release at least 0.1 seconds before landing for perfect timing. Hold J and K together to spin and flip simultaneously at 360° per second on each axis. Add L for a grab. Each key releases independently. Each distinct extra trick adds 0.5 to the multiplier. Each matching trick in the last four completions halves its base value. The combo resets on landing, while repetition history lasts until R.

Finish at least 0.1 seconds before landing for +25%. An unfinished grab loses the jump. Flip landings must be within 20° of upright. Use the indicated A or D key to level first, then straighten any sideways spin. The worse angle sets the penalty. Land within 20° of either end of the board to avoid skidding. Beyond that, penalties scale up to 18% immediate trick speed loss and 60% of the current combo at 90°. Hold the indicated A or D key to realign. You keep sliding under drag until corrected.

## Obstacle playtest

Ramps are 144 m apart. Every other ramp is required to cross a wall. Follow the directional warning and ride up the striped deck without pressing Space. Hitting the wall stops the run. Choose Respawn to restart from zero with a countdown or Back to menu to leave. After five seconds the game returns to the menu automatically. Saved personal bests remain intact. Arrows show the side of the obstacle. The fish leaps based on distance so its path repeats after reset.

Coconuts take 15% of speed, buoys 30%, logs 35%, fish 50%, rocks 75%. Hits interrupt airborne combos. Pass within one metre of a collision for 150 points, or clear the obstacle in the air and land an aligned trick for 200 extra points. These bonus values are provisional. The 23 m wide course repeats 18 obstacles in six staggered groups. Dashed foam lines show the edges. Collision volumes approximate the visible shapes.

## Personal best ghost

Complete the chosen distance to save your banked score and recording. Press R to start over and G to show or hide the ghost. The HUD compares scores at the same elapsed simulation time. The ghost fades from view when overlapping you and after its finish. Respawning starts a new recording. Only a strictly higher score replaces your best.

Recordings use versioned IndexedDB storage per course and browser origin. Use the same browser profile, hostname and port between sessions. If storage is unavailable, the game keeps a session-only best. Run `node ghost-test.mjs` with the local server running to test finish, reload, toggling and best-score replacement in isolated Chromium storage.

## Tropical Paradise preview

Add `?tropical` to the local URL to play the environment study. The 500 m layout is shared with practice, with separate personal bests. The visual curl is hidden to check sightlines. Use `node tropical-test.mjs` for browser screenshots.

## Rocky Canyon

Open [Rocky Canyon](http://127.0.0.1:5173/?canyon) while Vite is running. The 500 m canyon has a separate best ghost. Avoid the rising rocks and floating logs. The two compulsory wall ramps are at 102 m and 390 m. Between them, keep right for the main passage or line up on the left ramp at 246 m. Release steering before takeoff to land between the gold markers on the second wave. An aligned transfer adds 500 points. A rough transfer costs 32% of speed.

Run `node canyon-test.mjs` with the local server and Playwright browser installed to capture the approach and shortcut.

## Storm Breaker

Open [Storm Breaker](http://127.0.0.1:5173/?storm) or add `?storm` to the URL Vite prints. The drift arrow shows which way the water pushes. Counter with A or D before the ramp lip. In the air your line is locked. Wreckage takes 60% of your speed. Keep your trick within 14° of alignment for a clean landing.

Run `node storm-test.mjs` with Vite on port 5173 to refresh the screenshots.

## Midnight Tide

Open [Midnight Tide](http://127.0.0.1:5173/?midnight) for the 500 m expert course. Jellyfish take 35% of your speed. Follow the glowing tunnels to find two gold gates. Pass through one in the air and land a clean trick to earn its bonus. The expert alignment tolerance is 11°. Your best ghost is saved separately.

Run `node midnight-test.mjs` with Vite on port 5173 for screenshots.

## Sound

Settings and Pause both offer Master volume, Music and Sound effects. The effects slider includes the ocean, board, countdown, tricks, impacts and results. Set music to zero to ride with only environmental sounds and feedback. Your browser saves the levels locally. If a browser blocks automatic playback, click or press a gameplay key. Original recordings ship in public/audio and play locally through Web Audio.

The menu and each course have separate instrumental themes. Practice uses the original theme. The menu music starts on interaction. Each course loads only its own soundtrack and environmental recordings alongside the shared surf, spray and landing sounds. Music controls the soundtrack. Sound effects controls environmental sounds, water, hazard cues and feedback.

## GitHub Pages

[Play Afterwave](https://gamerid1221.github.io/Afterwave/). Source lives on `main`. GitHub Pages serves a separate `gh-pages` branch containing the production build and a `.nojekyll` file. Pushing source to main alone does not publish it.

To verify a release with Playwright Chromium installed, run `npm test`, `npm run build`, then `node release-test.mjs`. After publishing, `node release-test.mjs --live` checks the public site in a fresh browser session. Local game records stay with the browser origin where they were earned.
