# Localist design direction

## Three possible directions

### Theme Name: Field Notes
Very brief intro: An editorial travel intelligence system with printed-map warmth, tactile paper, and precise trust cues. It feels like a trusted local notebook translated into a modern interface.
Probability: 0.07

### Theme Name: Signal / Street
Very brief intro: A dark, kinetic city-signal interface built around urgency, broadcasts, and live availability. It makes the real-time layer feel fast and operational.
Probability: 0.03

### Theme Name: Soft Passport
Very brief intro: A light, optimistic travel companion with airy cards, sun-washed colors, and a welcoming social tone. It emphasizes discovery and ease over operational density.
Probability: 0.08

## Chosen approach: Field Notes

### Design Movement
Contemporary editorial design informed by field journals, Swiss information systems, and modern travel publishing.

### Core Principles
1. **Human signal over platform noise:** Every screen should surface a person, a place, or a verifiable reason to trust it.
2. **Warm precision:** Use a tactile, sunlit palette, but pair it with disciplined spacing, data labels, and crisp states.
3. **Evidence as interface:** Trust should be visible in the product through freshness, source counts, timestamps, and verification trails.
4. **Asymmetric discovery:** Prefer editorial compositions, side rails, and offset modules over generic centered cards.

### Color Philosophy
The signature color is **Saffron Signal** (#E9A23B), evoking local light, movement, and a human alert without the anxiety of red. Deep ink provides authority and readability. Sea-glass teal signals verified calm and fresh information. Paper cream creates the feeling of a physical field notebook rather than a cold SaaS dashboard.

### Layout Paradigm
A split field-guide layout: a strong editorial hero sits beside an active “signal board,” followed by an offset map / trust trail and a horizontal set of service “dispatches.” On mobile, the composition collapses into a vertical reading path with sticky action affordances.

### Signature Elements
- **Signal rail:** a slim live-status rail with timestamps, source counts, and amber/teal status dots.
- **Confidence trail:** a visual chain showing how an insight is sourced, checked, and refreshed.
- **Field-note labels:** small uppercase captions such as NOW, VERIFIED, and LOCAL TAKE that feel like editorial annotations.

### Interaction Philosophy
Actions should feel like making a clear request to a real person. Buttons use direct language, and interactions reveal context rather than hiding it. Every service card explains the human action, the base price, and the confidence mechanism before the user commits.

### Animation
Use short, tactile transitions: signal dots pulse slowly, cards lift by 2px on hover, and the confidence trail reveals one step at a time. Avoid theatrical motion. Respect reduced motion preferences.

### Typography System
Use **Fraunces** for display headlines and **DM Sans** for interface text. Fraunces brings a distinctive editorial voice; DM Sans keeps labels, prices, and operational UI clear. Headlines should be tight and slightly irregular; labels should use uppercase tracking and compact weights.

### Brand Essence
Localist is the human layer between a traveler and an unfamiliar place: for curious travelers who want the truth on the ground, not the most optimized search result. Personality: **observant, candid, resourceful**.

### Brand Voice
Headlines sound like a well-traveled friend with a good eye. CTAs are specific and active, never generic. Microcopy explains what will happen next.

Example lines:
- “Ask someone who is there right now.”
- “A good plan starts with one honest local take.”

### Wordmark & Logo
The mark is a location pin fused with a four-point compass star: the point says “place,” the star says “orientation.” The wordmark should pair a high-contrast serif with compact sans labels, never a default system lockup.

### Signature Brand Color
**Saffron Signal — #E9A23B**

## Product innovations included in the prototype

- **Confidence trail:** Each recommendation exposes freshness, local source count, and the verification path.
- **Signal mix:** Travelers can switch between Explore, Now, and Errands without leaving the primary screen.
- **Clarity pricing:** Service cards show the base fee, what the guide actually does, and the guarantee in one glance.
- **Arrival pulse:** A lightweight onboarding control lets a traveler choose whether they want calm discovery or live operational help.
- **Guide radar:** The guide experience is represented as an adjacent product surface, showing how requests become paid micro-opportunities.
- **Trust badge anatomy:** Verified businesses explain the audit ingredients instead of treating the badge as a decorative stamp.

## Implementation note
This is a frontend prototype. Real payments, identity verification, live chat, GPS tethering, AI moderation, and audit submission are represented as intentional interaction states and explanatory UI rather than connected backend behavior.
