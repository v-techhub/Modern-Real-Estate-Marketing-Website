---
name: apple-native-studio-form
description: >-
  Build compact, Apple-native multi-stage studio forms with frosted translucent
  headers, spring-animated macOS segmented steppers, System Settings grouped
  assessment lists, interactive NumberFlow DurationScrubbers with synthesized
  picker-wheel audio, authentic brand/native chip icons, and an optional
  visual branching Workflow Studio canvas as the final stage.
---

# Apple-Native Studio Form & Visual Workflow Builder

Use this pattern whenever building a multi-section business form, intake wizard, or process/workflow builder that should feel like a crisp, compact macOS / iPadOS native app rather than a sprawling web form.

---

## 1. Layout & Shell Architecture

1. **Compact Centered Proportions**
   - Keep standard form stages centered at `max-width: 740px; width: 100%; margin: 0 auto;` with `22px 24px` card padding and `18px` vertical rhythm.
   - Expand smoothly (`max-width: 1060px`) only when entering a split-pane visual canvas stage (e.g. the final Workflow Studio stage).
   - Keep standard input/select controls compact (`min-height: 36px`, `border-radius: 9px`, `0.84rem` font).

2. **Frosted Translucent Sticky Header**
   - Use `position: sticky; top: 8px; z-index: 10;` with `background: color-mix(in srgb, var(--bg-card) 84%, transparent); backdrop-filter: saturate(180%) blur(20px);`.
   - Include: colored app icon tile (`var(--accent-color)` / `var(--accent-fg)`), live title preview (`values.Title || "Untitled"`), status badge, and compact **Save Draft** + primary **Submit** buttons.

3. **macOS Segmented Stage Stepper**
   - Render stages inside a translucent track (`background: rgba(118, 118, 128, 0.11); padding: 3px; border-radius: 10px;`).
   - Animate the active white thumb using Motion's `layoutId="activeStagePill"` (`type: "spring", bounce: 0, duration: 0.3`).
   - **Rule:** Never put a colored border or colored glow shadow on the white segmented thumb; keep it a pure elevated white pill (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 1px rgba(0, 0, 0, 0.05)`). Apply the theme accent only to the active stage's small number badge.
   - Show a small red dot on any stage pill whose fields have validation errors, and auto-jump to the first stage with errors on submit.

---

## 2. Theme & Color Preference Fidelity

Never hardcode `#ffffff`, `#0f172a`, or brand hexes in form/studio SCSS modules. Always bind to the app's CSS custom properties:
- Surfaces & text: `var(--bg-card)`, `var(--bg-surface)`, `var(--bg-input)`, `var(--text-main)`, `var(--text-secondary)`, `var(--border-color)`, `var(--border-subtle)`
- Active palette: `var(--accent-color)`, `var(--accent-fg)`, `var(--accent-soft)`, `var(--accent-border)`, `var(--accent-ring)`, `var(--primary-color)`, `var(--primary-fg)`
- Add instant pointer-down feedback (`:active { transform: scale(0.96); transition: transform 100ms ease-out; }`) on all buttons, chips, segmented pills, and canvas nodes.

---

## 3. Native Controls by Field Type

- **Short Enums (2–5 options):** Use compact segmented pill controls (`SegmentedField`) rather than `<select>` dropdowns.
- **Multi-Question Suitability / Assessment Lists:** Use an **Apple System Settings grouped inset list** (`1px solid var(--border-color)` container with `1px` row dividers):
  - Left column: Question title (`*`) + 1-line helper hint.
  - Right column: Single-line, non-wrapping `inlineSegTrack` (`grid-auto-flow: column; white-space: nowrap;`) so options like `Yes | No | Sometimes | Unsure` never wrap onto two lines.
  - Top of card: Live completion meter (`X of N criteria completed` + progress bar).
- **Multi-Select Chips with Native/Brand Icons:**
  - Pair every descriptive chip label with a `13px–15px` icon.
  - For well-known enterprise apps (Microsoft Excel, SharePoint, Outlook, Teams, SAP, Power BI), render crisp inline brand SVGs (`ToolBrandIcon`) rather than generic icons or external URLs that can fail behind corporate CSPs.
- **Time / Duration Inputs (`DurationScrubber`):**
  - Replace cramped `[Number] + [Unit Dropdown]` pairs with an interactive scrubber card:
    - Header: Label + inline `min | hr | day` segmented unit toggle.
    - Readout: `@number-flow/react` `<NumberFlow>` for smooth rolling digits, switching to an auto-focused `<input type="number">` on click for exact typing.
    - Scrub track: `setPointerCapture` 1:1 pointer tracking with **0ms CSS transition while dragging** (`dragPct`), settling smoothly on release, plus a critically damped `motion.div` thumb scale (`1 -> 1.22`) and dynamic `effectiveMax` scale expansion.
    - Sound: Synthesize a subtle Web Audio API picker-wheel tick (`step`, `preset`, `boundary` envelopes) whenever the snapped value changes.
    - Footer: Unit-aware quick preset pills (`5min`, `15min`, `30min`, `45min`, `60min`, `90min`, etc.).

---

## 4. Visual Branching Workflow Studio (Final Stage)

For processes with optional sequential and conditional steps:
1. **Split-Pane Layout:** Left/center dot-grid canvas (`radial-gradient(var(--border-color) 1px, transparent 1px)`) + docked right inspector (`336px`).
2. **Canvas Elements:**
   - Green `Start Point` pill at top (displaying the process trigger).
   - Selectable step node cards with color-coded `StepType` icon badges (`Manual`, `Automated`, `Decision`), order badge (`01`, `02`), and `var(--accent-soft)` + `var(--accent-ring)` selection highlight.
   - **Decision Branching:** When `StepType === "Decision"`, render a horizontal fork rail below the node with side-by-side branch columns, clickable condition pills (`"Yes"`, `"No"`, `"Escalate"`, etc.), and an inline `+ Add Branch` pill.
   - Floating frosted bottom toolbar: zoom (`-`, `%`, `+`, reset), total step count & duration readout, and `+ Add Step`.
3. **SharePoint Persistence (Two-Pass Sync):**
   - Store `ParentStepId` (Number) and `BranchLabel` (Text) on the child steps list.
   - **Pass 1:** Create/update all step items and map `localId -> SharePoint Id`.
   - **Pass 2:** Update `ParentStepId` using the resolved SharePoint IDs so newly created parent and child steps link cleanly in a single save.

---

## Reference Implementation in This Repo
- [AutomationForm.tsx](../../src/webparts/automationLogger/features/automations/components/AutomationForm.tsx) & [AutomationForm.module.scss](../../src/webparts/automationLogger/features/automations/components/AutomationForm.module.scss)
- [DurationScrubber.tsx](../../src/webparts/automationLogger/features/automations/components/DurationScrubber.tsx) & [DurationScrubber.module.scss](../../src/webparts/automationLogger/features/automations/components/DurationScrubber.module.scss)
- [StepBuilder.tsx](../../src/webparts/automationLogger/features/automations/components/StepBuilder.tsx) & [StepBuilder.module.scss](../../src/webparts/automationLogger/features/automations/components/StepBuilder.module.scss)
- [ToolBrandIcon.tsx](../../src/webparts/automationLogger/features/automations/components/ToolBrandIcon.tsx)
