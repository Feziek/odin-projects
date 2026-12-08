# Basic Information Site

A simple multi-page website served with Node.js and Express. Built as part of [The Odin Project](https://www.theodinproject.com/) NodeJS curriculum.

## Features

- Serves static HTML pages through Express routes
- Routes: Home (`/`), About (`/about`), Contact Me (`/contact-me`)
- Custom 404 page for any unmatched route
- ES Modules syntax

## Tech Stack

- Node.js
- Express
- HTML

## Project Structure

```
basic-information-site-project/
├── src/
│   ├── pages/
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── contact-me.html
│   │   └── 404.html
│   └── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js v20.11 or higher (the server uses `import.meta.dirname`)
- npm

### Installation

1. Clone the repository
2. Navigate to the project folder
3. Install dependencies:

```bash
npm install
```

### Running the Server

```bash
node src/index.js
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

## Routes

| Route         | Page            |
| ------------- | --------------- |
| `/`           | `index.html`    |
| `/about`      | `about.html`    |
| `/contact-me` | `contact-me.html` |
| Anything else | `404.html` (404 status) |

## Author

Joseph Clark Sabado ([@Feziek](https://github.com/Feziek))