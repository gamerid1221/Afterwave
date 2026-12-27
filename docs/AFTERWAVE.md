# AFTERWAVE | Phase 0 design and roadmap

Phases 1–5 approved. Phase 6 Rocky Canyon awaiting feedback. No deployment.

A desktop-first browser game about turning the shape of the water into speed, then spending that speed on expressive lines and clean landings. Eventually the highest style score on each course sets a personal ghost. Time provides context. A mistake costs momentum and gives the rider a chance to recover.

![Generated camera concept, no game footage](carve.png)

## The first minute

Spawn moving halfway up one long, gently varying wave. Let go and glide. Turn downhill, feel the board accelerate, compress through the bottom turn and release as the board redirects uphill. Follow the curved wake back toward the foam. Either cut back before the lip or pop over it, steer toward the descent and land. Repeat without a finish screen. R restores the same starting state instantly.

Three playtest questions govern approval.

1. Can a first-time player draw a shallow S and then deliberately tighten it without fighting the camera?
2. Can they feel a well-timed pump carry them higher on the next climb with the speed display hidden?
3. Can they predict takeoff, see the landing, and regain speed after a sideways touchdown?

If a question fails, tune that interaction before adding content. Compare runs from the same reset, change one parameter at a time and repeat. Include a plain glide and repeated button taps as controls.

## Proposed decisions

| Choice | Recommended | Alternative |
|---|---|---|
| Stack | TypeScript, Three.js, Vite and HTML/CSS. Small local build and direct control over water, with camera and tools built by hand. | Babylon.js offers more built-in scene tools but adds engine conventions for a small custom simulation. |
| Water | One mathematical height field. Easy to sample and tune, cannot curl overhead. | A parametric surface supports barrels but makes finding the correct contact point harder. Revisit before barrels. |
| Keyboard | A/D steer, hold Shift to compress and release to pump, Space to pop. Independent timing costs an extra key. | A/D steer, Space compresses and releases into a pump or crest jump. Easier reach, harder to stay grounded near the lip. |
| Camera | Elevated chase with a stable horizon and gentle look ahead. Shows the landing, softens apparent speed. | Low chase emphasizes speed but can hide the far side of a crest. |

### Movement model

- Run at a fixed 120 Hz initially. Sample controls per tick and interpolate presentation between ticks. Ramp keyboard pressure quickly into lean. Turn the board first and let velocity follow with bounded lateral slip. Shallow changes preserve speed, abrupt skids lose it.
- Project gravity onto the face. Add mild forward drive for recovery, speed-dependent drag to limit runaway speed and a small timed impulse for a loaded turn released into the climb. Require a fresh compression and direction change to earn another boost.
- Sample the nose and tail to pitch the board. Keep the board in contact until an intentional pop near the lip or a sufficiently fast departure over a convex crest. Carry tangent velocity into flight with limited air steering. Buffer slightly early jump presses.
- Detect a downward crossing relative to the moving surface. Compare board heading with velocity along the landing slope. Forgive small errors, bleed speed progressively for larger ones and blend back to contact. No forced reset.

### Architecture and verification

Keep input, fixed-step clock, wave sampling, board simulation and tuning data independent of Three.js. The view reads snapshots for board, placeholder pose, camera, wake and a temporary speed readout. Build the visible mesh from the same wave function and time as contact. Increase mesh density near the board and measure interpolation error. Keep shader detail cosmetic.

Automate glide, turn reversal, timed versus spammed pumps, launch, landing, restart and identical tick inputs at 30/60/120 render FPS. Check frame times against a 60 FPS target on the test desktop. Inspect side views for clipping and chase footage for jitter. Test keyboard combinations for missed inputs. Supply local run instructions and actual rendered screenshots at Phase 1 review.

Later add scoring and collision events, seeded course definitions and a read-only ghost interpolating timestamped transforms, actions and score. Version recordings by course and simulation revision to prevent stale comparisons. Use IndexedDB for best runs and localStorage for small preferences. No backend or runtime remote assets.

## Art direction

The six references suggest sunlit mint water framed by angular stone, warm board ornament, a compact blue rider silhouette, low views through monumental arches, violet underwater glow and storm-lit cyan surf. For the test retain only value contrast, a golden board, simple dark rider, foam edge and wake. The mockup explores framing. The prototype needs a clearer continuous foam line along the actual launch edge. Defer costumes, ruins, weather and decorative effects.

## Roadmap

Rough solo development estimates in working days, excluding review waits. Re-estimate after movement testing. Each milestone ends with tests, known issues and approval before proceeding.

| Phase | Deliverable | Estimate |
|---|---|---|
| 0 | Design and concept review | Approved |
| 1 | One wave and carving, then pumping, flight, landing and camera playtests | Approved |
| 2 | Tricks, landing grades, combos and basic HUD | Approved |
| 3 | Fish, buoys, rocks and recoverable hits | Approved |
| 4 | Per-course best-score recording, persistence and replay | Approved |
| 5 | Tropical Paradise, visual preview | Approved |
| 6 | Rocky Canyon, Storm Breaker, Midnight Tide reviewed individually | Rocky Canyon review |
| 7 | Approved menus, sound, optimization and balance | 10–20 |
| 8 | Local acceptance, browser checks, build and documentation | 3–7 |
| 9 | Hosting and release | Separate explicit permission |

Barrels and transfers need a separate geometry test before a course depends on them. Character, board, environments and final UI need visual review before production. Art and animation remain the largest schedule uncertainties.

Phase 1 review update — curling sections added. The overhead lip is visual only. Board contact still uses the lower face. Airborne steering inputs queue a landing turn. See [browser capture](barrel.jpg).

Phase 2 uses timed holds and one-jump combos. The [HUD mockups](hud.html) compare split and grouped readouts. The prototype uses the split layout to keep trick feedback away from the total. See the [controls and scoring](../README.md), [backflip](flip.jpg) and [combo landing](landing.jpg). No changes to wave geometry or steering. Barrel and transfer scoring await their gameplay systems.

Phase 2 revision — free spin, angle-based speed and combo penalties, manual skid recovery. [Sideways landing](skid.jpg) and [recovery](corrected.jpg).

Phase 2 revision — K now holds any flip angle on release. [Manual recovery](tilted.jpg) uses A or D to level before correcting yaw.

Phase 3 prototype — J and K together now take one second for a complete rotation. [Buoy](buoy.jpg), [fish](fish.jpg), [rock](rock.jpg) and [impact](impact.jpg) captured in Chromium. Repeatable obstacle placement, speed loss, recovery, near misses and aerial clearances tested.

Phase 3 density pass — narrowed the rideable area to 21 m. Six staggered groups of three include [floating logs and coconuts](timber.jpg).

Phase 3 ramps — widened the course to 23 m. Six repeating ramp placements with automatic takeoff. [Approach](ramp.jpg) and [trick clearance](rampLanding.jpg).

Phase 3 wall pass — first ramp at 102 m, then every 144 m. Alternate ramps are mandatory for a [full-width wall](ramp.jpg). Misses now restart the entire run.

Phase 4 — 500 m practice course. Fixed-tick snapshots, interpolated ghost, indexed local storage and live score delta. [Replay](ghost.jpg) and [finish](finish500.jpg) verified in Chromium.

Phase 5 visual study — [concept art](tropical-concept.png), [in-game approach](tropical.jpg) and [ramp jump](tropicalAir.jpg). The optional preview uses the practice layout. Full route design and production assets await review. Only a failed wall crossing forces a restart.

Phase 5 character study — original gold mask, cyan plume, blue robe and cape based on the supplied rider references. [Close-up](riderFront.jpg), [chase camera](rider.jpg), [grab](holding.jpg). Run node rider-test.mjs for the review cameras.

Phase 5 art revision — softer water and sun reflection, tiered shrines, garden terraces and animated reef fish. [Gameplay](reef.jpg) and [aerial view](tropicalAir.jpg).

Phase 6 — [Rocky Canyon](canyon.jpg) includes sandstone cliffs, waterfalls, ancient bridges, rising rocks, and a [shortcut ramp](takeoff.jpg) to a second wave. Awaiting review before Storm Breaker.
