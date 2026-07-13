The primary interactive control for actions and form submission, built on the Precision Console token set.

```jsx
<Button variant="primary" size="md" onClick={checkout}>Check out</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost" onLight>See pricing</Button>
<Button variant="destructive">Void invoice</Button>
```

Notable:
- `variant="primary"` uses Control Cyan — keep to one dominant action per screen/section.
- `onLight` flips secondary/ghost text colors for use on the Paper surface (marketing pages).
- Pass `iconLeft`/`iconRight` as a rendered icon element (e.g. a Lucide icon) — Button does not bundle an icon set.
