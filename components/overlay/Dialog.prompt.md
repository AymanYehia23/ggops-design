A centered modal for confirmations and short forms — required for destructive/financially consequential actions (e.g. void invoice, close shift).

```jsx
<Dialog open={open} title="Close shift?" onClose={() => setOpen(false)}
  actions={<><Button variant="secondary" onClick={cancel}>Cancel</Button><Button variant="primary" onClick={confirm}>Close shift</Button></>}>
  This generates the Z-report and locks the register.
</Dialog>
```
