# Redux Counter Tutorial

![React](https://img.shields.io/badge/React-18.2.0-blue) ![Redux](https://img.shields.io/badge/Redux-9.2.0-764abc) ![Vite](https://img.shields.io/badge/Vite-4.1.18-orange)

A simple yet practical counter application built with React, Redux Toolkit, and Vite. This project is perfect for learning the fundamentals of Redux state management in modern React applications.

## 📋 Overview

This is a learning-focused counter application that demonstrates core Redux Toolkit concepts including:
- Creating slices with `createSlice`
- Managing global state
- Dispatching actions
- Working with reducers

The application allows you to increment/decrement a counter by 1, increment/decrement by custom amounts, and reset the counter value to zero.

## ✨ Features

- **Increment**: Increase the counter value by 1
- **Decrement**: Decrease the counter value by 1
- **Custom Amount**: Increase or decrease the counter by entering a specific number
- **Reset**: Reset the counter value to zero
- **Real-time Updates**: Instantly see state changes across the application
- **Redux DevTools Integration**: Debug your state with Redux DevTools

## 🚀 Tech Stack

- **Frontend Framework**: React 19.2.0
- **State Management**: Redux Toolkit 9.2.0 & Redux 9.2.0
- **Build Tool**: Vite 4.1.18
- **Routing**: React Router DOM 7.11.0
- **CSS Framework**: Tailwind CSS 4.1.18
- **Node.js Runtime**: Node 19.0.0

## 📋 Project Structure

```
Redux-counter-tutorial/
├── public/              # Static assets
├── src/
│   ├── App.jsx        # Main application component
│   ├── main.jsx       # Application entry point
│   └── store/
│       ├── store.js     # Redux store configuration
│       └── slices/      # Redux slices
├── index.html         # HTML template
├── package.json       # Project dependencies
├── vite.config.js     # Vite configuration
└── eslint.config.js   # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Lakshya52/Redux-counter-tutorial.git
cd Redux-counter-tutorial
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

## 📚 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement (HMR).

### Production Build
```bash
npm run build
```
Builds the application for production.

### Preview Build
```bash
npm run preview
```
Preview the production build locally.

### Lint
```bash
npm run lint
```
Run ESLint to check code quality.

## 📦 Learning Concepts

This project demonstrates:

### Redux Fundamentals
- **Store**: Centralized state container
- **Reducers**: Pure functions that manage state
- **Actions**: Objects that describe what happened
- **Selectors**: Functions to extract state data
- **Middleware**: Tools like Redux Thunk for async operations

### Redux Toolkit
- Creating slices with automatic action creators
- Simplified reducer writing with Immer
- Built-in Redux DevTools integration

### React Best Practices
- Functional components with hooks
- Custom hooks for reusable logic
- Component composition
- Props management

## 📄 Code Example

### Creating a Redux Slice
```javascript
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    }
  }
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
```

### Using in Components
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './store/slices/counterSlice';

function Counter() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
```

## 🤍 Debugging

This project includes Redux DevTools support. To use it:

1. Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools-extension) for your browser
2. Open Redux DevTools while the app is running
3. View actions, state changes, and time-travel debug

## 📑 Resources

- [Redux Documentation](https://redux.js.org/)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## 😛 Motivation

As mentioned in the project description: *"To increase/decrease the amount by 1. And increase/decrease by entering a special number. This project also have a reset button, so that you can reset the value to zero, but it won't reset your life, so stay positive!"* 😊

## 👤 Author

**Lakshya52**
- GitHub: [@Lakshya52](https://github.com/Lakshya52)
- Repository: [Redux-counter-tutorial](https://github.com/Lakshya52/Redux-counter-tutorial)

## 📝 License

This project is open source and available under the MIT License.

## 🤟 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Happy Coding!** If this project helped you learn Redux, please consider giving it a ⭐ star!
