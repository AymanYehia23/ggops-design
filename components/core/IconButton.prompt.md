A square icon-only control for toolbars, cards, and table rows — always requires an accessible `label`.

```jsx
<IconButton icon={<Pencil size={18} />} label="Edit station" />
<IconButton icon={<X size={18} />} label="Dismiss" variant="ghost" size="sm" />
```

Notable: icons are Lucide (approved 2px rounded-outline family) rendered by the consumer, not bundled here.
