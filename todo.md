# LocalLoop expansion checklist

- [x] Replace the single landing-page prototype with a shared multi-view application shell.
- [x] Add Traveler views: home, destination explorer, destination detail, ask a local, chat, urgent local request, physical errand, and AI trip planner.
- [x] Add Local / Student Guide dashboard with profile verification, contributions, requests, earnings, and audit tasks.
- [x] Add Business portal with verification request, audit status, badge management, and analytics summary.
- [x] Add shared mock data for destinations, guides, businesses, requests, chats, and itinerary results.
- [x] Add frontend-only interactions for filters, tabs, sliders, chat messages, request states, save/share, and itinerary generation.
- [x] Preserve Localist / Field Notes brand language while incorporating the updated travel-tech navy, teal, emerald, and warm orange direction.
- [x] Validate desktop and mobile layouts, typecheck, production build, and save a final checkpoint.
- [x] Add simulated login/signup with Traveler, Local Guide, and Business Owner demo entry points.
- [x] Persist the selected role locally and change navigation/content according to role-based access.
- [x] Add a Traveler dashboard with upcoming trips, saved places, active chats, requests, and recommended nearby places.
- [x] Add a structured mock local-knowledge database with contribution provenance, confidence, freshness, and source counts.
- [x] Make AI planner recommendations visibly derive from local contributions and explain why each place was selected.
- [x] Add local information conflict handling, stale-information warnings, source inspection, and Ask a Local Now / Request Local Check escalation states.
- [x] Validate login, role switching, traveler dashboard, recommendation transparency, and trust-state interactions before the next checkpoint.

## Milestone 1 — Hyderabad knowledge base only
- [x] Freeze AI planner work until the Hyderabad knowledge base and UI are accepted.
- [x] Convert the provided Hyderabad city and place records into a typed frontend knowledge-base module without inventing missing facts.
- [x] Add city-level metadata: languages, tourism categories, transport modes, and dataset freshness.
- [x] Add a searchable/filterable Hyderabad knowledge-base explorer with categories, areas, crowd, access, confidence, and verification status.
- [x] Show place cards with source-aware fields: timings, cost status, visit duration, access, confidence, last verified, and local tips.
- [x] Build place detail views with local snapshot, provenance/source links, freshness warnings, nearby places, and request-local-check escalation when data is incomplete or stale.
- [x] Add explicit treatment for `needs_verification`, `partially_verified`, `variable`, and missing fields instead of silently filling values.
- [x] Validate the knowledge-base explorer and place details on desktop and mobile; only after acceptance may AI planner work resume.
- [x] Keep official/government place records separate from the local/student contribution layer.
- [x] Add verified Hyderabad student/local reports with contributor, information type, evidence, confidence, verification, and supporting-report fields.
- [x] Show source conflicts when official/approximate data and local reports disagree, with each side labeled and dated.
- [x] Add a user form to submit a new local recommendation or a correction for an existing place.
- [x] Add submission review states: pending review, needs evidence, approved, and rejected; do not present user submissions as verified immediately.
- [x] Add a contribution ledger/demo inspection surface showing report source, last updated, confidence, and verification status.
- [x] Validate contribution submission, conflict display, and source separation on desktop and mobile without enabling the AI planner.

## Frontend-only correction
- [x] Keep Hyderabad records internal to frontend source modules; expose them only through traveler-facing screens.
- [x] Remove visible admin, city-data, data-management, CMS, backend, and milestone-process language from the traveler UI.
- [x] Rename the visible Hyderabad knowledge-base entry to Explore Hyderabad / traveler-facing language.
- [x] Add `getHyderabadKnowledge()` as an internal frontend accessor without backend/API behavior.
- [x] Add a non-functional `generateTripPlan(preferences, cityKnowledge)` placeholder for future work without enabling the AI planner.
- [x] Validate no admin/data-management option is visible and that Explore Hyderabad remains the default traveler experience.

## Traveler-first trip planner
- [x] Remove Explore Hyderabad as a primary traveler navigation item; make Plan My Trip the main traveler CTA.
- [x] Build a multi-step planner: destination, dates, travelers, budget, transport, preferences, food, accommodation, review, and generate.
- [x] Calculate trip duration from start/end dates and make traveler counts affect budget totals.
- [x] Add transport choices for private car, bike, bus, train, metro, cab, flight, and mixed transport.
- [x] Show private-vehicle fields only for car/bike/SUV selections and calculate fuel, tolls, parking, and road transport totals dynamically.
- [x] Show public-transport preferences instead of vehicle fields for bus/train/metro/mixed selections.
- [x] Generate a frontend-only Hyderabad itinerary from internal place, route, transport, and local-report data with explicit unknown/verification fallbacks.
- [x] Show a transparent planning progress state and final roadmap with transport segments, costs, walking, transfers, local road warnings, and source/freshness context.
- [x] Validate the planner on desktop and mobile without exposing admin/data-management UI.

## Reference template adaptation
- [x] Inspect the provided salon landing-page reference and document its layout, typography, color, imagery, motion, and responsive patterns.
- [x] Decide which reference patterns transfer to Localist and which must remain Localist-specific for trip planning and trust evidence.
- [x] Redesign the Localist shell, homepage, planner entry, and supporting sections using the reference template’s visual language.
- [x] Preserve the traveler-first Plan a Trip flow, Hyderabad data boundary, local evidence rails, and roadmap outputs.
- [x] Validate the template-inspired redesign on desktop and mobile and save a new checkpoint.

## Uploaded template ZIP integration
- [x] Inspect the uploaded ZIP contents, package metadata, routes, reusable components, assets, and design tokens before editing Localist.
- [x] Compare the ZIP architecture with Localist’s React/Vite structure and document which pieces can be reused safely.
- [x] Preserve Localist’s existing Field Notes tokens, Hyderabad data boundary, and traveler-first planner unless an architecture conflict makes a minimal change necessary.
- [x] Integrate only the selected reusable template components/assets and adapt them to Localist content and interactions.
- [x] Validate the integrated app, planner behavior, responsive layout, and preserved design-system behavior before saving a checkpoint.

## Typography and UI polish
- [x] Audit the supplied HandwritingText component and choose a safe production integration path without making the app depend on an unreliable external runtime.
- [x] Add a reference-inspired handwritten/italic accent treatment while preserving Fraunces/DM Sans and the existing Field Notes tokens.
- [x] Apply the accent treatment selectively to Localist’s hero and key CTA copy without reducing readability or layout stability.
- [x] Fix minor issues found in the current UI, including anchor offset behavior, mobile sticky navigation, button semantics, image alt text, and planner/home transitions.
- [x] Validate the typography and UI polish across desktop/mobile, typecheck, production build, and planner interactions.

## Account switching reliability
- [x] Trace role/auth localStorage keys, login state initialization, dashboard routing, shell nav, and logout behavior.
- [x] Ensure only valid roles are restored from storage and stale/invalid role values recover to Traveler.
- [x] Add an explicit role switcher that clears stale view state and routes to the selected role dashboard.
- [x] Make logout clear auth and role state consistently and return to a clean traveler home state.
- [x] Fix mobile and desktop account controls so switching works from either surface.
- [x] Validate Traveler, Local Guide, Business Owner, switch, refresh, logout, and invalid-state flows.








