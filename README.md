# Student Registration Form

Using React JavaScript, `useState`, and `useRef`.

## Measuring Part A renders

Part A uses controlled inputs and `useState`. Open the browser developer console,
type one character in the Khmer name field, and count the `render` logs.

The app is wrapped in React `<StrictMode>`. In development, React may intentionally
invoke the component function twice for a render/update. This means typing one
character can show two render logs, although the UI performs one state update.
In a production build, or outside Strict Mode, one character typically produces
one render for the component.
