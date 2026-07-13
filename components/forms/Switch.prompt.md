A boolean toggle for settings — use over Checkbox when the action takes effect immediately rather than on form submit.

```jsx
<Switch label="Enable offline mode" checked={offline} onChange={(e) => setOffline(e.target.checked)} />
```
