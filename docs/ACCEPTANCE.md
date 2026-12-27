# Afterwave · Phase 8 local acceptance

[Open the local game](http://127.0.0.1:5173/) if the development server is already running. Start with Tropical Paradise at 300 m to check the new finish. Try 1,000 m for an airborne finish after the last wall.

## Local setup

Use Node.js 22.16 or newer with npm and a desktop browser supporting WebGL 2. Open Terminal in the project folder. Install dependencies on a fresh checkout or after a lockfile change.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Leave that terminal running. If the port is already in use by Afterwave, use the existing server. Press Control+C in the server terminal to stop it. Use the same browser profile, host and port for personal records. Private browsing and blocked site storage may prevent persistence.

## Play through a run

1. Choose a track, pick 300, 500 or 1,000 m, and select **Ride track**. The timer and ghost should wait for the countdown.
2. Carve with A and D. Hold Shift as you change direction, then release to pump. Press Space near the crest while turning. In the air, hold J to spin, K to flip or L to grab. A or D queues the next turn. Check that releasing a key feels smooth.
3. Follow the wall warning. Line up early and ride straight onto the striped ramp. It launches automatically. Required ramp positions are 102 m, 390 m, 678 m and 966 m when within the selected course.
4. Cross the checkered line. The HUD disappears, the surfer glides and the camera eases sideways. Results start fading in after about one second. Confirm the rider stays visible on a wide screen and the score and time stay fixed. The system reduced-motion preference skips the fade.
5. Select **Retry**. Use G to toggle the saved ghost, then check **Records** from the menu. Scores are separate for each track and distance. Only a higher score replaces the best run.

## Additional checks

- Miss a ramp. The rider should drop to the board. Test Respawn, Back to menu and the five-second automatic return on separate attempts.
- Use Escape to pause and resume. Check that the timer stops and Space still jumps after resuming.
- Try the Rocky Canyon transfer, Storm Breaker crosscurrents and Midnight Tide aerial gates. Check the frame rate and control response on your own display, including during combined tricks.
- Try another desktop browser and resize the window. Report clipped buttons, slowdowns, missing effects, or any difference in movement.

## Automated checks and production build

With Vite running on port 5173, open another terminal in the project folder.

```sh
npm test
npx playwright install chromium --only-shell
npm run test:browser
npm run build
```

The browser installation is needed once per Playwright version. The physics suite covers all twelve track and distance combinations. The Chromium suite uses isolated browser profiles, controlled frame timing and selected rendered frames to test menus, scoring, wall recovery, finishes and ghost persistence. It updates screenshots in docs. These tests do not measure real-time frame rate. The build type-checks the project and writes dist locally. To review it locally, run `npx vite preview --host 127.0.0.1` and open the printed address. That port has separate records.

## Report an issue

Send the track, distance, approximate metre marker, browser and version, device, keys pressed, what you expected and what happened. Include how often it happens and a screenshot or short recording if possible. For a blank screen, include the first browser console error.

## Scope of this pass

Live ghost time gaps remain unfinished. The HUD compares ghost scores and displays elapsed run time. Browser verification so far covers Chromium. Other browsers and sustained 60 FPS need hands-on testing. Deployment waits for explicit approval.

## Audio checks before deployment

Open Settings and adjust Master volume, Music and Sound effects. Zero mutes the selected channel. Music and ocean ambience should be audible independently. Some browsers require a click, tap or gameplay key after navigation to start audio.

Try a carve, jump, combined trick, grab, landing and collision. Listen for changes between the board cutting through water and being airborne. Use Escape to change the mix in the pause panel. Reload and verify the same levels. Switch tabs and check that sound stops while the game is hidden. Run `node audio-test.mjs` for the Chromium volume and persistence check.

## Course audio pass

Run `node soundscape-test.mjs` with Vite on port 5173 to check music selection, spray rate, thunder and Midnight Tide pulses in Chromium. For a listening test, lower Music first and try headphones.

- Tropical Paradise has palm rustle, birds, shrine chimes, fish splashes and buoy bells.
- Rocky Canyon has directional waterfalls, rock sounds and echoes beneath bridges.
- Storm Breaker has steady rain, thunder after lightning and creaking wrecks.
- Midnight Tide has drifting aurora sounds, crystals, tunnel sweeps and pulsing jellyfish.

Compare slowing down after an impact with accelerating out of a pump. Spray should shorten and speed up with motion. Board noise fades during airtime.
