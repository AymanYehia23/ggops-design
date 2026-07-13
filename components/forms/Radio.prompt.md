A single radio option; compose several with a shared `name` to form a group (no group wrapper is provided — layout with flex/gap).

```jsx
<Radio name="billing" label="Hourly" checked={mode==="hourly"} onChange={() => setMode("hourly")} />
<Radio name="billing" label="Fixed" checked={mode==="fixed"} onChange={() => setMode("fixed")} />
```
