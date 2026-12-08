# NewForm component

`newform.jsx` contains a controlled form with two fields:

- `name`
- `email`

## How it works

The form values are stored together in React state:

```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
});
```

Both inputs are controlled because their `value` comes from `formData`:

```jsx
<input
  name="name"
  value={formData.name}
  onChange={handleChange}
/>
```

The email input works the same way, using `name="email"` and
`value={formData.email}`.

## `handleChange`

```jsx
function handleChange(e) {
  const { name, value } = e.target;

  setFormData((previousData) => ({
    ...previousData,
    [name]: value,
  }));
}
```

`e.target.name` identifies which input changed. The computed property
`[name]` updates only that field while `...previousData` keeps the other
field unchanged.

For example, typing in the email field updates `formData.email` without
removing `formData.name`.

## `handleSubmit`

```jsx
function handleSubmit(e) {
  e.preventDefault();
  console.log(formData);
}
```

`preventDefault()` prevents the browser from reloading the page. At submit
time, `formData` contains the current name and email values.

## Why these inputs are controlled

React is the source of truth for both fields:

- `value` displays the current React state.
- `onChange` updates React state whenever the user types.
- The displayed values update immediately as state changes.
