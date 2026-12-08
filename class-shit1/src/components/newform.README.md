# Understanding `newform.jsx`

This component demonstrates how to create and handle a basic React form.
The form collects a user's name and email.

## What is a form?

A form collects information from a user. Common form fields include:

- Name
- Email
- Password
- Message
- Search text

A React form usually needs:

1. Input fields
2. State to store the input values
3. Change handlers
4. A submit handler
5. Validation
6. Code that uses or sends the submitted data

## Basic HTML form

```html
<form>
  <label>Name</label>
  <input type="text" />

  <button type="submit">Submit</button>
</form>
```

The `<form>` groups related fields together. A button with
`type="submit"` submits the form.

## The React form

The component starts by importing `useState`:

```jsx
import { useState } from 'react';
```

`useState` lets React remember the values typed by the user.

## 1. Create form state

```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
});
```

The initial state is:

```js
{
  name: '',
  email: '',
}
```

`formData` contains the current values. `setFormData` changes those values.

## 2. Connect inputs to state

The name input is controlled by React:

```jsx
<input
  id="name"
  name="name"
  type="text"
  value={formData.name}
  onChange={handleChange}
/>
```

The email input works in the same way:

```jsx
<input
  id="email"
  name="email"
  type="email"
  value={formData.email}
  onChange={handleChange}
/>
```

Important properties:

- `id` connects the input to its `<label>`.
- `name` identifies which field changed.
- `value` displays the value stored in React state.
- `onChange` runs whenever the user types.
- `type="email"` tells the browser this field is for an email address.

## 3. Update the state

```jsx
function handleChange(e) {
  const { name, value } = e.target;

  setFormData((previousData) => ({
    ...previousData,
    [name]: value,
  }));
}
```

Here is what happens when the user types:

1. `e.target` is the input that changed.
2. `name` identifies the input, such as `"name"` or `"email"`.
3. `value` contains the new text.
4. `...previousData` keeps the other field unchanged.
5. `[name]: value` updates only the field that changed.

For example, after typing `Devansh` in the name field:

```js
{
  name: 'Devansh',
  email: '',
}
```

After then typing `devansh@example.com` in the email field:

```js
{
  name: 'Devansh',
  email: 'devansh@example.com',
}
```

## 4. Handle submission

The form uses the submit handler like this:

```jsx
<form onSubmit={handleSubmit}>
```

The handler is:

```jsx
function handleSubmit(e) {
  e.preventDefault();
  console.log(formData);
}
```

`e.preventDefault()` stops the browser from refreshing the page. At this
point, `formData` contains the current name and email values. In a real
application, this is where you might send the data to an API.

## 5. Add validation

Before using the data, check whether it is valid:

```jsx
function handleSubmit(e) {
  e.preventDefault();

  if (formData.name.trim() === '') {
    alert('Please enter your name');
    return;
  }

  if (formData.email.trim() === '') {
    alert('Please enter your email');
    return;
  }

  console.log(formData);
}
```

`trim()` removes extra spaces from the beginning and end. `return` stops
submission when the data is invalid.

For production applications, show validation messages in the UI instead of
using `alert`.

## 6. Clear the form

To clear both fields:

```jsx
function clearForm() {
  setFormData({
    name: '',
    email: '',
  });
}
```

Use a non-submit button for clearing:

```jsx
<button type="button" onClick={clearForm}>
  Clear
</button>
```

`type="button"` is important because it prevents the Clear button from
submitting the form.

## Controlled and uncontrolled forms

### Controlled input

React stores and controls the value:

```jsx
<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

Use controlled inputs when you need:

- Live validation
- Character counters
- Conditional UI
- Input formatting
- Immediate access to current values

### Uncontrolled input

The browser stores the value, and React reads it with a ref:

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />

console.log(inputRef.current.value);
```

Uncontrolled inputs can be useful for simple forms where values are only
needed when the form is submitted.

## Complete form flow

Most React forms follow this pattern:

```text
Create state
    ↓
Connect each input to state
    ↓
Update state when the user types
    ↓
Prevent the browser's default submission
    ↓
Validate the data
    ↓
Send or use the data
    ↓
Clear the form or show a result
```

In this component, both the name and email inputs are controlled because
their `value` comes from React state and their `onChange` handler updates
that state.
