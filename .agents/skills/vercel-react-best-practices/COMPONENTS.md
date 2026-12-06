For **Along**, classify components by composition and responsibility—not simply by visual size.

```text
Atom → smallest reusable UI primitive
Molecule → small combination of atoms
Organism → complete reusable interface section
Page → route-level composition
Feature → business behaviour and domain logic
```

## Atoms

Small components that cannot reasonably be divided into other reusable components:

```text
components/atoms/
├── Avatar/
├── Badge/
├── Button/
├── Checkbox/
├── Divider/
├── IconButton/
├── Input/
├── Label/
├── Logo/
├── Radio/
├── Skeleton/
├── Spinner/
├── Switch/
├── Textarea/
├── Tooltip/
└── Typography/
```

Examples:

```tsx
<Button variant="primary">Create trip</Button>

<Badge variant="success">Synced</Badge>

<Avatar name="Victor Adeshina" src={avatarUrl} />

<IconButton label="Open menu">
  <MenuIcon />
</IconButton>
```

Atoms should not know about trips, votes, itineraries, or expenses.

## Molecules

Small reusable combinations of atoms that perform one focused UI task:

```text
components/molecules/
├── AvatarGroup/
├── ConfirmDialog/
├── DateRangeField/
├── EmptyState/
├── FormField/
├── MemberSelect/
├── MoneyInput/
├── OfflineIndicator/
├── SearchField/
├── SegmentedControl/
├── StatItem/
├── ThemeToggle/
└── Toast/
```

Examples:

```text
FormField
├── Label
├── Input
└── ValidationMessage
```

```text
MoneyInput
├── CurrencySelect
└── Input
```

```text
OfflineIndicator
├── StatusIcon
├── Text
└── Badge
```

A molecule may understand a small UI concept such as money, dates or connectivity, but it should not coordinate a whole feature.

## Organisms

Larger, meaningful interface sections made from atoms and molecules:

```text
components/organisms/
├── AppSidebar/
├── MobileNavigation/
├── Navbar/
├── NotificationPanel/
├── PageHeader/
└── UserMenu/
```

Feature-specific organisms should remain inside their feature:

```text
features/
├── trips/
│   └── components/
│       ├── TripCard/
│       ├── TripList/
│       ├── TripHeader/
│       └── TripMembersPanel/
│
├── voting/
│   └── components/
│       ├── DestinationPoll/
│       ├── SuggestionList/
│       └── VotingResults/
│
├── itinerary/
│   └── components/
│       ├── ItineraryTimeline/
│       ├── ItineraryDay/
│       └── ActivityEditor/
│
└── expenses/
    └── components/
        ├── ExpenseForm/
        ├── ExpenseList/
        ├── BalanceSummary/
        └── SplitExpensePanel/
```

For example:

```text
DestinationPoll
├── PageHeader
├── AvatarGroup
├── DestinationOption
│   ├── Radio
│   ├── Badge
│   └── Typography
└── Button
```
