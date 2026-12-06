Ahhh, yes — **you want a reusable instruction/skill for the coding agent itself**, not another prompt specifically for this Vortex screen.

Something you can keep in the repo and have the agent repeatedly reference whenever it creates or revamps UI — so the standard becomes *“make this feel exceptional”* without you having to explain Apple-level polish, motion, spacing, interaction quality, native behavior, etc. every time.

I'd make it framework-aware but **product-agnostic**, so it works for Flutter now and can still guide React/React Native/web work later.

# Premium Product UI/UX Design & Motion Skill

Use this skill whenever designing, implementing, reviewing, or revamping a user-facing interface.

This is not a request to simply make the interface "pretty."

The objective is to create interfaces that **feel exceptionally good to use**: polished, intentional, responsive, tactile, coherent, and production-ready.

Think about the level of craft found in excellent products from teams such as Apple, Linear, Airbnb, Stripe, Vercel, Arc, Notion, Revolut, and other mature product organizations.

Do not blindly imitate any one product's visual language.

Instead, apply the underlying principles that make excellent interfaces feel excellent.

---

# 1. Design before coding

Before changing UI, understand:

* What is the user's primary goal?
* What should they notice first?
* What is the primary action?
* What information is secondary?
* What can be removed?
* What deserves visual emphasis?
* What should happen after each interaction?
* What should the user feel while using this screen?
* What are the loading, empty, error, disabled, success, and edge states?

Do not preserve an existing layout simply because it already exists.

If the hierarchy or interaction model can be substantially improved, improve it.

However, do not redesign unrelated parts of the product unnecessarily.

---

# 2. Make it feel designed, not generated

Avoid common AI-generated UI patterns.

Do not automatically reach for:

* cards around every section
* excessive rounded rectangles
* gradients everywhere
* glowing elements
* glassmorphism
* huge hero text
* oversized CTA buttons
* excessive pills
* decorative blobs
* random illustrations
* floating elements without purpose
* excessive shadows
* excessive blur
* icons inside colored rounded squares everywhere
* perfectly symmetrical layouts when natural composition would work better
* unnecessary explanatory text

A premium interface is often quieter than an average interface.

Use restraint.

Prefer:

**hierarchy + typography + spacing + composition + interaction**

over decoration.

---

# 3. Establish strong hierarchy

Every screen should have an obvious visual order.

A user should understand within seconds:

1. where they are
2. what the screen is about
3. what matters most
4. what they can do
5. what happens next

Use:

* size
* weight
* spacing
* position
* contrast
* grouping

before introducing additional containers or colors.

Do not give every action equal visual importance.

Primary, secondary, tertiary, and destructive actions should feel different.

---

# 4. Typography is part of the interface

Typography must feel deliberate.

Use a restrained type scale.

Avoid making everything bold.

Prefer approximately:

* Display/page title → bold or semibold
* Section title → semibold
* Primary content → medium/regular
* Supporting content → regular
* Metadata → regular with reduced contrast

Use tighter tracking carefully on large headings.

Give body copy comfortable line height.

Avoid extremely light gray text that sacrifices readability.

Avoid unnecessary uppercase text.

Use uppercase primarily for small labels when appropriate.

Typography should create hierarchy before containers do.

---

# 5. Spacing must have rhythm

Do not scatter arbitrary padding values throughout the interface.

Use a spacing system.

For example:

```text
4
8
12
16
20
24
32
40
48
64
```

Not every screen must use these exact values, but spacing should follow a recognizable rhythm.

Related elements stay closer together.

Unrelated sections receive more separation.

Prefer whitespace over unnecessary borders.

Watch optical spacing, not just mathematical spacing.

A 24px gap is not automatically correct simply because the design system says 24px.

Adjust when the composition visually requires it.

---

# 6. Composition matters

Avoid making interfaces look like stacked components from a UI library.

Think about the entire screen as a composition.

Balance:

* dense areas
* quiet areas
* imagery
* typography
* controls
* negative space

Important visual elements should have room to breathe.

Do not center everything by default.

Do not make everything perfectly symmetrical by default.

Controlled asymmetry can make interfaces feel considerably more natural and editorial.

---

# 7. Use imagery intentionally

When imagery improves the experience, use it.

Good candidates include:

* photography
* avatars
* product previews
* maps
* illustrations
* diagrams
* contextual imagery
* branded visual compositions

But imagery must communicate something.

Do not add generic stock imagery merely because a screen feels empty.

A visual should reinforce:

* context
* identity
* emotion
* product value
* content

For social products, real people and avatars can communicate connection better than abstract illustrations.

For financial products, meaningful data visualization may communicate more than photography.

For productivity products, product/content previews may work better.

Let the product determine the visual.

---

# 8. Native first

For mobile applications, respect the platform.

Do not recreate system functionality unnecessarily.

Prefer native:

* share sheets
* keyboards
* context menus
* navigation gestures
* contact pickers
* date/time pickers
* permission flows
* haptics
* accessibility behavior
* back navigation
* scrolling physics

A custom implementation should exist only when it materially improves the experience.

iOS should feel comfortable to an iOS user.

Android should feel comfortable to an Android user.

The product identity can remain consistent while platform behavior remains native.

---

# 9. Interaction design is part of visual design

Never treat a screen as a static screenshot.

For every interactive element consider:

```text
idle
hover        // where applicable
pressed
focused
selected
disabled
loading
success
error
```

Buttons should respond immediately.

Rows should feel tappable.

Inputs should communicate focus.

Async actions should communicate progress.

Success should provide feedback.

Errors should explain recovery.

The interface should never leave the user wondering whether their action worked.

---

# 10. Motion should explain, not decorate

Animation is not an ornament.

Use motion to communicate:

* entrance
* exit
* hierarchy
* continuity
* state change
* spatial relationship
* confirmation
* progress

Avoid animation simply because something can move.

Good motion often feels almost invisible.

---

# 11. Motion language

Default toward subtle movement.

Common movement distances:

```text
4px – 16px
```

Avoid having ordinary UI elements fly across large portions of the screen.

Good durations:

```text
Micro interaction:
80–180ms

Component transition:
180–300ms

Screen/large transition:
250–450ms

Complex staged entrance:
400–700ms
```

These are guidelines, not rigid rules.

Fast interactions should feel immediate.

Large spatial changes can take slightly longer.

---

# 12. Easing

Avoid robotic linear animation for natural UI movement.

Good general-purpose curves include equivalents of:

```text
easeOutCubic

cubic-bezier(0.16, 1, 0.3, 1)
```

Use spring physics when the interaction benefits from physicality.

Springs should generally be controlled rather than bouncy.

Do not make every interaction bounce.

---

# 13. Entrance animations

Do not animate the entire screen as one block.

Reveal hierarchy.

For example:

```text
header
↓
primary visual/content
↓
primary action
↓
secondary content
↓
supporting information
```

Use tiny stagger intervals such as:

```text
40–100ms
```

Combine subtle:

* opacity
* translation
* scale

Example:

```text
opacity: 0 → 1
translateY: 8 → 0
scale: 0.98 → 1
```

Do not animate from absurd positions outside the viewport.

The final result should feel like the interface settles naturally into place.

---

# 14. Press interactions

Interactive surfaces should react immediately.

For appropriate controls, consider:

```text
scale: 1 → 0.98
```

or:

```text
opacity: 1 → 0.9
```

within approximately:

```text
80–120ms
```

Use these effects selectively.

Do not make every list item visibly shrink.

Native ripple/highlight behavior may already be the better solution.

---

# 15. Haptics

On supported mobile platforms, use haptics intentionally.

Examples:

### Selection

Light selection feedback.

### Successful action

Light impact or success feedback.

### Important state change

Appropriate medium feedback.

### Destructive action

Feedback appropriate to severity.

Do not trigger haptics for every tap.

Overuse destroys their value.

---

# 16. Gesture quality

Where appropriate, support natural gestures:

* swipe
* drag
* pull
* long press
* pinch
* dismiss
* reorder

But never add gestures merely to demonstrate technical capability.

Gestures should have:

* resistance
* thresholds
* cancellation
* velocity awareness
* visual feedback
* sensible snapping

The UI should track the user's finger naturally.

---

# 17. Perceived performance

A premium interface feels fast even when work is happening.

Avoid unnecessary spinners.

Prefer:

* skeletons
* optimistic updates
* progressive loading
* cached content
* placeholders matching final geometry
* immediate interaction feedback

Never allow loading states to cause large layout jumps.

Keep animation smooth while asynchronous work occurs.

---

# 18. Loading states

Loading states should resemble the content that will replace them.

Avoid generic giant centered loaders when a skeleton is more appropriate.

Use shimmer sparingly.

Skeletons should not become visual entertainment.

For very short operations, avoid flashing a loader unnecessarily.

---

# 19. Empty states

An empty state is part of the product.

It should answer:

1. What happened?
2. Why is this empty?
3. What can I do?

Use imagery only if useful.

Keep the primary recovery action obvious.

Do not make empty states unnecessarily dramatic.

---

# 20. Error states

Errors should be human and actionable.

Avoid:

```text
Something went wrong.
```

when more useful information is available.

Tell users:

* what failed
* whether their data/action is safe
* what they can do
* whether retrying makes sense

Preserve user input whenever possible.

---

# 21. Success states

Do not automatically show a giant success modal.

Choose feedback proportional to the action.

Small action:

```text
toast
inline confirmation
icon transition
haptic
```

Major completion:

```text
dedicated success state
```

Make success satisfying without becoming theatrical.

---

# 22. Micro-interactions

Look for small opportunities to make interactions feel crafted.

Examples:

* copy icon → checkmark
* save icon smoothly fills
* toggle thumb follows physical movement
* bookmark changes state
* selected tab indicator glides
* chevron rotates when content expands
* counter smoothly updates
* avatar subtly responds to selection
* button label transitions into progress
* successful upload settles into its final state

These should communicate state.

Avoid animation for animation's sake.

---

# 23. Navigation transitions

Transitions should preserve spatial continuity.

If an item expands into a detail view, consider whether a shared-element transition makes sense.

If content comes from below, a bottom sheet may be more natural than a new page.

If the user is making a temporary selection, avoid unnecessary navigation.

Choose between:

* page
* sheet
* dialog
* popover
* inline expansion

based on the mental model of the task.

---

# 24. Bottom sheets

Bottom sheets should feel physically connected to the bottom edge.

Include when appropriate:

* drag handle
* rounded top corners
* safe area
* interactive dismissal
* keyboard awareness

Avoid turning every secondary screen into a bottom sheet.

Use them for contextual or temporary tasks.

---

# 25. Scroll experience

Scrolling should feel native and uninterrupted.

Avoid:

* nested scrolling unnecessarily
* scroll-jacking
* excessive sticky elements
* content jumping
* giant blank spaces
* horizontal scrolling with unclear affordance

Consider progressive header behavior where useful.

Important controls should remain reachable.

---

# 26. Visual depth

Use depth sparingly.

Prefer hierarchy through surfaces and spacing before shadows.

If shadows are needed:

* keep them soft
* keep opacity low
* avoid enormous blur radii
* ensure they communicate elevation

A border may work better than a shadow.

A background change may work better than either.

---

# 27. Color

Use brand color intentionally.

Brand color should communicate things like:

* action
* selection
* emphasis
* identity

Do not paint every icon and decorative element with the brand color.

Neutral colors make brand accents stronger.

Ensure sufficient contrast.

Support dark mode when required by the product.

---

# 28. Icons

Use a coherent icon family.

Keep:

* stroke weight
* size
* optical alignment
* corner character

consistent.

Do not mix unrelated icon styles.

Avoid putting every icon inside a colored rounded square.

Sometimes the best icon treatment is simply:

```text
icon
```

---

# 29. Cards

Before creating a card, ask:

> Does this content actually need a separate surface?

If not, don't create one.

Use cards when they communicate:

* grouping
* containment
* interactivity
* elevation
* distinct objects

Do not use cards merely because multiple elements belong near one another.

---

# 30. Buttons

Avoid defaulting to giant full-width buttons.

Button prominence should reflect action importance.

Use:

* primary
* secondary
* tertiary
* text
* icon

actions appropriately.

Button labels should describe the action.

Prefer:

```text
Create trip
Invite friend
Save changes
Continue
```

over vague:

```text
Submit
Okay
Proceed
```

when context allows.

---

# 31. Forms

Forms should feel effortless.

Use:

* correct keyboard types
* autofill
* sensible defaults
* inline validation
* clear focus states
* appropriate input formatting
* logical tab/focus order

Do not validate aggressively while the user is still typing unless helpful.

Keep entered data after errors.

Move focus intelligently.

---

# 32. Accessibility

Premium design includes accessibility.

Always consider:

* semantic labels
* screen readers
* keyboard navigation
* dynamic text
* contrast
* reduced motion
* minimum touch targets
* focus visibility

Minimum mobile touch target should generally be around:

```text
44x44
```

Do not make accessibility an afterthought.

---

# 33. Reduced motion

Respect the user's reduced-motion preference.

When reduced motion is enabled:

* remove decorative movement
* remove parallax
* reduce large spatial transitions
* retain essential state feedback
* prefer fades where necessary

The interface must remain fully understandable without animation.

---

# 34. Responsive design

Never implement a screenshot using absolute coordinates.

Design systems, not screenshots.

Test:

* narrow phones
* standard phones
* large phones
* tablets when supported
* different text scales
* keyboard open
* landscape when applicable

Use constraints and adaptive layouts.

---

# 35. Flutter implementation quality

When implementing in Flutter:

Prefer native Flutter animation primitives when they are sufficient:

```dart
AnimatedContainer
AnimatedOpacity
AnimatedSwitcher
TweenAnimationBuilder
AnimationController
FadeTransition
SlideTransition
ScaleTransition
Hero
```

Use `CustomPainter` for genuinely custom visuals.

Use platform APIs and mature packages for system functionality instead of recreating native experiences.

Avoid unnecessary animation dependencies.

Keep animations on compositor-friendly properties where possible.

Do not rebuild large widget trees on every animation tick unnecessarily.

Aim for smooth performance on both 60Hz and 120Hz devices.

---

# 36. Flutter component architecture

Do not create enormous `build()` methods.

Extract meaningful components.

Example:

```text
Screen
 ├─ Header
 ├─ HeroVisual
 ├─ ContentSection
 │   ├─ Item
 │   ├─ Item
 │   └─ Item
 └─ SupportingAction
```

Do not over-componentize trivial wrappers either.

Components should represent meaningful UI concepts.

---

# 37. Design tokens

Use the project's existing design system whenever possible.

Centralize:

* colors
* typography
* spacing
* radii
* elevation
* animation durations
* motion curves

Do not scatter magic values throughout implementation.

For example:

```dart
AppSpacing.sm
AppSpacing.md
AppSpacing.lg

AppRadius.md

AppColors.primary

AppMotion.fast
AppMotion.standard
AppMotion.emphasized
```

If the project already has equivalents, use them instead of introducing another system.

---

# 38. Preserve product identity

Do not make every application literally look like Apple, Linear, or Vercel.

Learn from their:

* restraint
* hierarchy
* consistency
* responsiveness
* motion
* attention to detail

Then express the current product's own identity.

Brand should appear through deliberate choices rather than decoration.

---

# 39. Review your own work

Before declaring a UI complete, review it critically.

Ask:

### Visual

* Is anything unnecessarily large?
* Is anything unnecessarily bold?
* Are there too many containers?
* Are there too many colors?
* Is spacing consistent?
* Is alignment optically correct?
* Is hierarchy obvious?
* Does the screen have enough breathing room?
* Does it have too much empty space?
* Does anything look AI-generated?

### Interaction

* Does every tap respond immediately?
* Are loading states handled?
* Are disabled states handled?
* Are errors recoverable?
* Are transitions coherent?
* Can anything be simplified?

### Motion

* Does animation communicate something?
* Is anything moving unnecessarily?
* Are durations too slow?
* Are springs too bouncy?
* Are entrance animations subtle?
* Does reduced motion work?

### Native behavior

* Are system features being recreated unnecessarily?
* Does back navigation behave correctly?
* Does keyboard behavior feel natural?
* Are system sheets used where appropriate?
* Are permissions requested contextually?

### Product quality

Finally ask:

> Would this feel believable if it appeared tomorrow inside a world-class production application?

If the answer is no, identify why and improve it.

---

# 40. Final standard

Do not optimize for:

> "Looks impressive in a screenshot."

Optimize for:

> "Feels incredible in someone's hand."

A great interface should feel obvious, fast, calm, responsive, and effortless.

Users should not be thinking about the animation curve, spacing system, haptic feedback, loading architecture, or component hierarchy.

They should simply feel:

**this app is really well made.**

That is the standard.

This is the one I'd actually keep as an **agent-level reusable skill**. Then individual prompts can be ridiculously short, e.g. *“Revamp this screen. Follow the Premium Product UI/UX skill and preserve existing functionality.”* The agent already has the broader standard for design, native behavior, Flutter implementation, states, motion, and polish.
