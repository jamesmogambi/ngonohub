# Kenyantapes

Kenyantapes is a high-performance video streaming platform built with Next.js 15, focusing on delivering a seamless user experience for video content discovery and playback.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), [Shadcn UI](https://ui.shadcn.com/)
- **Database:** [Firestore](https://www.mongodb.com/) (via [Google Cloud](https://mongoosejs.com/))
- **Authentication:** [Clerk](https://clerk.com/)
- **Video Infrastructure:** [MUX](https://www.mux.com/), [Firebase](https://firebase.google.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation

## ✨ Features

- **Video Streaming:** High-quality video playback powered by MUX.
- **Content Discovery:** Search with filters, category browsing, and tag-based navigation.
- **User Management:** Secure authentication and user profiles via Clerk.
- **Social Features:** Favorites, watch history, and playlists.
- **Interactive Elements:** Comments and ratings.
- **Performance:** Server-side rendering (SSR), optimized images, and dynamic sitemaps.
- **SEO & Performance:** Optimized metadata API and server components for minimal bundle size.

## 📋 Requirements

- **Node.js:** 20.x or later
- **Package Manager:** npm (comes with Node.js)
- **Database:** MongoDB (Local instance or Atlas)
- **Services:** Clerk account, Firebase project, MUX account

## 🛠️ Installation & Setup

1. **Clone the repository:**

    ```bash
    git clone https://github.com/jamesmogambi/kenyantapes.git
    cd kenyantapes
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Setup environment variables:**
   Create a `.env.local` file in the root directory and add the required variables (see [Environment Variables](#-environment-variables) section).

    ```bash
    cp .env.example .env.local # If .env.example exists
    ```

4. **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Environment Variables

Required variables for the application to function correctly:

| Variable                            | Description                                  |
| :---------------------------------- | :------------------------------------------- |
| `MONGODB_URI`                       | MongoDB connection string                    |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key                        |
| `CLERK_SECRET_KEY`                  | Clerk secret key                             |
| `NEXT_PUBLIC_FIREBASE_API_KEY`      | Firebase API key                             |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`  | Firebase auth domain                         |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`   | Firebase project ID                          |
| `MUX_TOKEN_ID`                      | MUX API token ID                             |
| `MUX_TOKEN_SECRET`                  | MUX API token secret                         |
| `ADMIN_PASSWORD`                    | Administrative password for protected routes |

_Note: See `.env.development` or `.env.production` for a full list of required variables._

## 📜 Available Scripts

- `npm run dev` – Start development server with Turbopack.
- `npm run build` – Build the application for production.
- `npm run start` – Start the production server.
- `npm run lint` – Run ESLint for code quality checks.

## 📁 Project Structure

```text
├── actions/            # Client-side actions and data fetching logic
├── app/               # Next.js App Router (pages, layouts, and API routes)
├── components/        # Reusable UI components (Shadcn UI, layouts)
├── fixtures/          # Mock data and test fixtures
├── lib/               # Utility functions and service initializations (Mongoose, Firebase)
├── models/            # Mongoose database models
├── server-actions/    # Next.js Server Actions
├── store/             # Zustand state management stores
├── types/             # TypeScript type definitions
└── public/            # Static assets (images, icons)
```

## 🧪 Tests

- TODO: Document testing framework and run commands.
- Currently, no automated tests are explicitly defined in `package.json`.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information (if available).

## 👥 Authors

- [@jamesmogambi](https://www.github.com/jamesmogambi)
