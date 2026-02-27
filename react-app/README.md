# Mini Store App

A simple React application built as part of a quiz assignment. It demonstrates:

- **User authentication** with a login form and protected routes.
- **Global state** management using `useReducer` and `useContext`.
- **Cart management** with add/remove operations, quantity tracking, and persistence in `localStorage`.
- **Navigation** using React Router, including a `ProtectedRoute` component.
- **Pages**: Login, Products, Checkout (protected), and Order Summary.

## Test Accounts (credentials shown on login page)

- `user@example.com` / `password123`
- `admin@test.com` / `admin`

## Getting Started

Run the following commands in the project root (`react-app`):

```bash
npm install    # install dependencies (react-router-dom already added)
npm start      # start development server
```

Navigate to [http://localhost:3000](http://localhost:3000/) to view the app. The login screen is displayed initially; use one of the test accounts to proceed to the products page.

## Available Scripts

- `npm start` - Run the app in development mode.
- `npm run build` - Create a production build in the `build` folder.
- `npm test` - Start the test runner.
- `npm run eject` - Eject from Create React App (one-way operation).

## Project Structure

```
src/
  context/        Global context provider & reducer
  components/     Navbar, ProtectedRoute
  pages/          Login, Products, Checkout, Summary
  App.js          Router setup and state provider
  index.js        Entry point
```

Feel free to browse the source for implementation details.
