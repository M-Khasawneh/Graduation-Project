# Triplus — Tourism Booking Platform

Triplus is a university graduation project that connects travelers with destinations, travel packages, and special offers. It gives tourism companies tools to manage their listings and bookings and provides administrators with a dashboard to oversee the platform.

**Built with Laravel 10, React 18, Inertia.js, Tailwind CSS, Vite, and MySQL.**

![Triplus welcome screen](public/github-images/welcome.png)

## What the platform covers

| Role | Capabilities |
| --- | --- |
| Travelers | Browse destinations, packages, and offers. Book packages, manage bookings, save favorites, and leave reviews. |
| Tourism companies | Manage company profiles, destinations, packages, and offers. Track bookings. |
| Administrators | Manage user and company accounts, moderate content, and review activity in the admin dashboard. |

## Screenshots

- [Admin dashboard](public/github-images/admin-home.png)
- [Destination management](public/github-images/admin-destination.png)
- [Package management](public/github-images/admin-package.png)
- [Offer management](public/github-images/admin-offer.png)

## Local setup

Requirements: PHP 8.1 or later, Composer, Node.js 22 or later, npm, and MySQL.

1. Clone the repository and install dependencies.

   ```sh
   git clone https://github.com/M-Khasawneh/Graduation-Project.git
   cd Graduation-Project
   composer install
   npm ci
   ```

2. Copy `.env.example` to `.env`, set the MySQL connection values, and create the Laravel app key.

   ```sh
   php artisan key:generate
   ```

   The checked-in migrations cover part of the application. The repository requires a compatible MySQL schema for the complete destination, package, and booking workflows.

3. With a compatible development database configured, link Laravel storage and build the frontend.

   ```sh
   php artisan storage:link
   npm run build
   php artisan serve
   ```

   Open `http://127.0.0.1:8000`. Use `npm run dev` in a separate terminal for frontend development.

## Project structure

| Path | Contents |
| --- | --- |
| [`app/`](app/) | Laravel controllers and models |
| [`routes/`](routes/) | Web, authentication, and API routes |
| [`resources/js/`](resources/js/) | Inertia pages and React components |
| [`database/`](database/) | Laravel migrations, factories, and seeders |
| [`tests/`](tests/) | Laravel feature and unit tests |
