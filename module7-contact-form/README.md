# Module 7 – Contact Form to API

A React + TypeScript course registration form built with Vite.

## Features

- Controlled inputs for Full Name, Email, Course, and Comments, stored in one typed `FormData` state object
- Typed change handler shared by the input, select, and textarea elements
- Validation before submit: name required, valid email format, course selected
- POST request with `fetch()` to the JSONPlaceholder test API (`https://jsonplaceholder.typicode.com/posts`)
- Loading state ("Submitting..."), error message on validation or network failure, and a `SuccessMessage` component after a successful submission

## Project Structure

```
src/
├── components/
│   ├── RegistrationForm.tsx
│   └── SuccessMessage.tsx
├── App.tsx
├── App.css
└── main.tsx
```

## Running Locally

```bash
npm install
npm run dev
```

## Note on the API

JSONPlaceholder is a fake test API. It accepts the POST and returns the submitted data with a new `id` (status 201), but nothing is actually saved.

## Live Demo

Vercel URL: (https://module7-contact-form-three.vercel.app/)
