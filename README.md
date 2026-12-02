# react-ui-bits

Three small React + Tailwind components from a production CRM, cleaned up for accessibility and with no icon-library dependency.

| Component | What it does |
|---|---|
| `StarRating` | Read-only by default; editable when given `onChange`. Editable mode is a proper radio group: arrow keys move, Enter or click picks, clicking the current value clears it, and hover previews. |
| `StatusPill` | A coloured pill for enum statuses (`NO_ANSWER` → red "No answer"). Pass your own map; unknown values render grey and readable. |
| `TableSkeleton`, `CardSkeleton`, `WidgetSkeleton` | Loading placeholders shaped like the real content, so the page doesn't jump. They're announced to screen readers, follow reduced-motion settings and support dark mode. |

## Use

```tsx
import { StarRating, StatusPill, TableSkeleton } from 'react-ui-bits';

<StarRating value={lead.rating} onChange={(r) => save({ rating: r })} label="Lead rating" />
<StatusPill status={call.status} />
<StatusPill status={order.status} styles={{ PAID: { tone: 'green', label: 'Paid' }, DUE: { tone: 'orange', label: 'Due' } }} />
{loading ? <TableSkeleton rows={8} cols={5} /> : <LeadsTable rows={rows} />}
```

Add the package to Tailwind's `content` paths so its classes are generated:

```js
content: ['./src/**/*.{ts,tsx}', './node_modules/react-ui-bits/dist/**/*.js']
```

## Licence

MIT
