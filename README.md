# LANKESTRA – Explore the Universe

LANKESTRA is a space exploration web application that allows users to discover astronomical information, explore the Solar System, browse deep-space images, and save their favorite discoveries and personal notes.

The application integrates NASA APIs and provides an interactive learning experience through a modern web interface.

## Features

### 1. Space Exploration
- Interactive Solar System simulation featuring the Sun and eight planets.
- Planet textures and orbital movement.
- Simulation speed controls, pause, and reset features.

### 2. Deep Space
- Explore different astronomical categories:
  - Nebulae
  - Galaxies
  - Black Holes
  - Supernovae
  - Star Clusters
  - Cosmic Phenomena
- Browse NASA images with search and Load More functionality.
- Locally cached images for offline viewing.

### 3. NASA Discoveries
- Astronomy Picture of the Day (APOD).
- Near-Earth Object information (NEOWS).
- Earth imagery through NASA EPIC.
- NASA Exoplanet Archive information.
- NASA Image and Video Library.
- Cached content and local image files to support access when internet or API services are unavailable.

### 4. User Accounts and Security
- User registration and login.
- Email verification.
- Password reset and password confirmation.
- Two-factor authentication and recovery codes.
- Passkey authentication.
- Profile management and profile photo upload/removal.

### 5. Favorites and Notes
- Create, view, update, and delete personal notes.
- Save and remove favorite discoveries.
- User-specific records protected by authentication.

### 6. AI Ask
- AI-powered question and answer feature for space-related topics.
- Integrated with the Google Gemini API.

## Technology Stack

| Category | Technology |
|---|---|
| Backend | Laravel 13 |
| Frontend | React 19 |
| SPA Integration | Inertia.js |
| Programming Language | PHP and TypeScript |
| Database | PostgreSQL |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui and Radix UI |
| 3D Visualization | Three.js |
| Astronomy Data | NASA APIs |
| AI Integration | Google Gemini API |
| Build Tool | Vite Plus |
| Authentication | Laravel Fortify |

## Requirements

Make sure the following are installed:

- PHP 8.3 or later
- Composer
- Node.js and npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/KienOdjoy1/LANKESTRA.git
cd LANKESTRA
```

### 2. Install dependencies

```bash
composer install
npm install
```

### 3. Configure environment variables

Create your environment file:

```bash
copy .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

### 4. Configure PostgreSQL

Create a PostgreSQL database named:

```text
lankestra_new
```

Update the database settings in your `.env` file according to your local PostgreSQL configuration:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=lankestra_new
DB_USERNAME=your_postgresql_username
DB_PASSWORD=your_postgresql_password
```

### 5. Configure API keys

Add your own API keys to the `.env` file:

```env
NASA_API_KEY=your_nasa_api_key
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

NASA API key: https://api.nasa.gov/

Google AI Studio: https://aistudio.google.com/

The application uses a default NASA `DEMO_KEY` when a personal NASA API key is not configured. API access may have lower limits when using the demo key.

### 6. Run database migrations

```bash
php artisan migrate
```

### 7. Create the public storage link

```bash
php artisan storage:link
```

### 8. Build frontend assets

```bash
npm run build
```

### 9. Start the application

In one terminal:

```bash
php artisan serve --host=localhost --port=8000
```

Open the application in your browser:

http://localhost:8000

For frontend development with hot reloading, run this in another terminal:

```bash
npm run dev
```

## Offline Support and Caching

LANKESTRA includes locally stored NASA images to support the demonstration when internet access or external APIs are unavailable.

The repository includes cached images in:

- `storage/app/public/deep-space/`
- `storage/app/public/discoveries/`

These cached assets allow the Deep Space and NASA Image Library sections to display previously retrieved images without depending entirely on live API requests.

Other API-driven information uses application caching and fallback handling where implemented.

## Testing and Code Checks

Run the TypeScript check:

```bash
npm run types:check
```

Build the production frontend:

```bash
npm run build
```

Run Laravel tests:

```bash
php artisan test
```

## Security Notes

- Never commit your `.env` file or expose API keys and passwords.
- Use your own database credentials and API keys.
- The `.env.example` file provides the environment configuration template.
- Authenticated routes protect user-specific features and records.

## Project Information

**Project Name:** LANKESTRA – Explore the Universe

**Course:** IT 110 – Web Systems and Technologies

**Project Type:** Full-Stack Web Application

**Repository:** https://github.com/KienOdjoy1/LANKESTRA

## Acknowledgments

- NASA for its public APIs and astronomy resources.
- Google for the Gemini API.
- Laravel, React, and other open-source technologies used in this project.
