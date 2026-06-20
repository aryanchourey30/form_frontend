# Contact Us Form

A responsive Contact Us form built with React and Vite. It collects a user's name, email address, and message, then submits the form data to the GreatFrontEnd contact-form API.

## Features

- Semantic, accessible HTML form controls
- Responsive layout for desktop and mobile screens
- Native `textarea` for longer messages
- Loading, success, and error feedback
- No client-side validation; validation is delegated to the server
- JSON form submission using the Fetch API

## API request

The form sends a `POST` request to:

```text
https://www.greatfrontend.com/api/questions/contact-form
```

The request body has the following structure:

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "message": "Hello!"
}
```

## Run locally

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

## Production build

```bash
npm run build
```

The generated production files will be placed in the `dist` directory.

## Tech stack

- React
- Vite
- CSS
