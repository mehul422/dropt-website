# Dropt Website

The official landing page and web application for Dropt.

## Prerequisites

Before running the application locally, make sure you have the following installed:

- **Node.js** (LTS version recommended, v18 or higher)
- **npm** (comes packaged with Node.js)

## Local Setup & Launch Instructions

Follow these steps to run the application on your local machine:

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd dropt-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Once started, the terminal will provide a local URL (typically `http://localhost:5173`). Open this link in your browser to view the application with hot reloading enabled.

## Production Build & Preview

To build and preview the optimized production assets locally:

1. **Build the project**:
   ```bash
   npm run build
   ```
   This compiles and outputs the production-ready static files into the `dist` directory.

2. **Preview the production build**:
   ```bash
   npm run preview
   ```
   This starts a local static web server to preview the built `dist` files precisely as they would behave in production.
