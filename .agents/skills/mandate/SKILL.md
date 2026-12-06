Refine the **LBA WBS application** into a polished, intuitive workspace for internal project managers. It should make planning, assigning work, managing documents, and tracking delivery feel clear and effortless.

Take inspiration from **Apple Health’s information hierarchy, Cowrywise’s visual discipline, and the responsiveness of well-crafted productivity applications**, while preserving WBS’s own identity.

This is a working project-management application. Design around real tasks, existing data, and complete workflows.

### Product context

WBS is a **React and SharePoint application** covering:

- Project overview and delivery tracking
- Project plans, work groups, tasks, and milestones
- Team membership and ownership
- Project documents and version history
- Audit logs and project activity
- Role-based access and settings

Build on the existing components, hooks, repositories, routes, and SharePoint structures. Preserve working behaviour and permission checks. Clearly identify any additional backend or list requirements.

Do not expose unfinished capabilities. Approval submission should remain unavailable until its workflow is implemented.

### Core experience

Users should understand **where they are, what needs attention, and what to do next** without training.

Prioritize:

- Clear hierarchy and readable typography
- Intentional spacing and consistent alignment
- Obvious primary and secondary actions
- Fast navigation and immediate feedback
- Accessible contrast, keyboard interaction, and visible focus
- Comfortable click and touch targets
- Useful defaults and minimal required input
- Progressive disclosure for advanced information

Make frequent actions easy to reach. Keep context visible while users edit, filter, or navigate.

### Make project planning intuitive

Users should not need to understand WBS terminology or database relationships to manage a project.

Present a plan as **named work groups containing tasks**, for example:

**Design**

- Create wireframes
- Review designs
- Confirm final design

Each group should have an obvious **Add task** action that automatically places the task inside it.

Use plain language:

- **Work group**, rather than “parent package”
- **Add task**, rather than “create work item”
- **Owner**, rather than technical assignment terminology
- **Move to another group**, rather than editing a parent lookup

Generate reference numbers and display order automatically. Keep references secondary and read-only.

The task editor should begin with **name, owner, and dates**. Place effort, budgets, risks, and other optional information under **More details**.

### Visual direction

Extend the landing page’s palette into a calm, light workspace:

- Warm white and soft neutral surfaces
- Charcoal text and primary buttons
- Restrained lavender and plum accents
- Soft rose accents where useful
- Distinct, accessible colours for status and feedback

Use typography, alignment, and spacing to create hierarchy. Prefer well-composed tables, grouped lists, and subtle section boundaries over filling every screen with cards.

Avoid generic gradients, excessive glass effects, glowing elements, oversized metric tiles, decorative charts, and repetitive dashboard layouts. The result should feel like a considered product, not a generic AI-generated interface.

Preserve existing theme support. Where dark mode is available, design its surfaces and contrast intentionally rather than simply inverting colours.

### Motion and interaction

Use motion to explain changes, preserve context, and acknowledge actions.

The preferred motion should **start quickly and settle gently**, using the application’s shared strong ease-out curve. Most transitions should last approximately **140–280ms**, depending on purpose.

Apply motion thoughtfully to:

- Drawers opening and closing
- Work groups expanding and collapsing
- Tabs and contextual panels
- Selection and completion states
- Progress changes
- Validation and save feedback

Keep actions responsive during transitions. Support interruption and reduced-motion preferences. Frequent keyboard interactions should feel immediate.

Use subtle press feedback and restrained movement. Avoid bouncing tables, animated decoration, or repeated entrance animations during filtering and routine updates.

### Complete workflows

Design connected workflows, not isolated screens:

**Projects:** overview → create or open project → review progress → manage plan, team, documents, and activity.

**Tasks:** choose group → add task → assign owner and dates → update progress → complete or move task.

**Documents:** choose project → upload → inspect details → update metadata or replace file → inspect available version history → recycle with confirmation.

**Audit:** browse workspace or project activity → filter and search → inspect an event → export when appropriate.

Preserve the user’s project context, filters, and unsaved input where practical.

### States and feedback

Account for:

- Initial loading and background refresh
- Empty projects, groups, document libraries, and search results
- Saving, uploading, and replacing files
- Successful actions
- Validation errors and permission restrictions
- Network failures and retry
- Partial plan generation
- Stale records and conflicting updates
- Unsaved changes
- Destructive-action confirmation

Never display a failed request as an empty result. Preserve entered information after failures and explain how to recover.

Keep technical setup details out of the normal workflow. Provide them in useful error details or administrator documentation when needed.

### Visuals and small details

Use crisp icons, readable avatars, clear status indicators, and purposeful progress visuals. Introduce illustrations only where they clarify an empty state or help users begin.

Polish should come from details: stable layouts, consistent controls, accurate labels, thoughtful focus handling, smooth drawers, useful confirmations, and clear feedback.

Completion should feel satisfying without interrupting work or turning project management into a game.

### Implementation and verification

Inspect the existing implementation before changing it. Reuse the established design system and components, and avoid unnecessary dependencies.

Verify responsive layouts, permissions, keyboard access, loading and error states, and the main workflows. Run relevant integration checks and the production build.

Clearly distinguish **implemented behaviour, locally tested behaviour, and behaviour verified in the browser or SharePoint tenant**.

### Final standard

The finished WBS experience should feel:

**Clear. Composed. Responsive. Modern. Intuitive. Cohesive. Dependable.**

Every screen, transition, control, and message should help a project manager understand the work and move it forward with confidence.
