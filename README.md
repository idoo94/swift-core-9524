# NovaSpark - Ignite Your Connections

Welcome to NovaSpark, a breathtaking, ultra-premium dating web application designed for adults (18+ only) with a focus on real connections, safety, and an unparalleled UI/UX. This project demonstrates a cutting-edge frontend built with React, Vite, and Tailwind CSS, orchestrated to deliver an experience akin to a $1M dollar tech startup.

## ✨ Features

-   **Authentication**: Secure sign-up/login with mandatory age verification (18+).
-   **Profile Management**: Comprehensive profile setup including multiple photos, bio, interests, location radius, and age filtering (same age or older).
-   **Swipe System**: Smooth, animated Tinder-style card swiping (like/pass) powered by `framer-motion`.
-   **Matching & Chat**: Dedicated matches page and a conceptual real-time messaging interface.
-   **Safety & Moderation**: Built-in mechanisms for reporting and blocking users.
-   **Ultra-Modern UI/UX**:
    -   **Dynamic Theming**: Dark & Light mode support.
    -   **Stunning Aesthetics**: "Insane" glassmorphism, 3D transform hover effects, animated gradient borders, and bento-box layouts.
    -   **Fluid Animations**: Advanced Tailwind-based micro-interactions and `framer-motion` page transitions.
    -   **Professional Layout**: Pro-level whitespace, massive high-impact typography, and seamless transitions.
-   **Mobile-First Design**: Ensures an app-like experience on all devices.

## 🚀 Tech Stack

**Frontend:**
-   **React 18+**: For building dynamic user interfaces.
-   **Vite**: Next-generation frontend tooling for a fast development experience.
-   **Tailwind CSS**: A utility-first CSS framework for rapid and consistent styling.
-   **Framer Motion**: For elegant and complex animations, especially the swipe cards.
-   **Lucide React**: For beautiful, customizable SVG icons.
-   **Radix UI Primitives**: Accessible UI components (`Dialog`, `DropdownMenu`, `Tabs`, `Popover`, `Accordion`, `Slot`).
-   **`clsx` & `tailwind-merge`**: For conditional styling and merging Tailwind classes effectively.
-   **`react-router-dom`**: For declarative routing.
-   **`react-intersection-observer`**: For scroll-triggered animations and lazy loading (though not fully implemented in demo, included for potential use).

**Backend (Conceptual / Vercel Serverless Functions):**
-   **Vercel Serverless Functions**: For API endpoints (demonstrated with a placeholder `api/index.js`).
-   **MongoDB (Conceptual)**: Database schema outlined for user, swipe, match, and message data.
-   **Authentication (Conceptual)**: JWT for session management.

**Hosting:**
-   **Vercel**: Ideal for deploying both the React frontend and serverless functions.

## 🛠️ Project Structure

```
novaspark/
├── public/
│   └── logo.svg
├── src/
│   ├── assets/ (images, videos, etc.)
│   ├── components/
│   │   ├── ui/ (reusable Radix/Tailwind components)
│   │   │   ├── accordion.jsx
│   │   │   ├── avatar.jsx
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── dialog.jsx
│   │   │   ├── dropdown-menu.jsx
│   │   │   ├── input.jsx
│   │   │   ├── label.jsx
│   │   │   ├── popover.jsx
│   │   │   └── tabs.jsx
│   │   ├── AgeVerificationModal.jsx
│   │   ├── AnimatedGradientBorder.jsx
│   │   ├── BentoGrid.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── pages/
│   │   ├── AuthPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── MatchesChatPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── ProfileSetupPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── SwipePage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── api/ (Vercel Serverless Functions)
│   └── index.js
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── vercel.json
└── README.md
```

## 🗄️ Database Schemas (Conceptual - MongoDB)

### `User` Collection
-   `_id`: ObjectId
-   `email`: String (unique)
-   `passwordHash`: String
-   `age`: Number (derived from `dob`, for quick filtering)
-   `dob`: Date
-   `gender`: String (`"male"`, `"female"`, `"non-binary"`, etc.)
-   `preferences`: { `gender`: String[], `minAge`: Number, `maxAge`: Number, `radius`: Number (km) }
-   `bio`: String
-   `photos`: String[] (URLs to cloud storage)
-   `location`: { `type`: "Point", `coordinates`: [longitude, latitude] }
-   `interests`: String[]
-   `isVerified`: Boolean (e.g., email, photo verification)
-   `createdAt`: Date
-   `updatedAt`: Date

### `Swipe` Collection
-   `_id`: ObjectId
-   `swiperId`: ObjectId (refers to `User._id`)
-   `swipedId`: ObjectId (refers to `User._id`)
-   `type`: String (`"like"`, `"pass"`)
-   `createdAt`: Date

### `Match` Collection
-   `_id`: ObjectId
-   `user1Id`: ObjectId (refers to `User._id`, always the lower `_id` to prevent duplicates)
-   `user2Id`: ObjectId (refers to `User._id`)
-   `createdAt`: Date

### `Message` Collection
-   `_id`: ObjectId
-   `matchId`: ObjectId (refers to `Match._id`)
-   `senderId`: ObjectId (refers to `User._id`)
-   `content`: String
-   `timestamp`: Date
-   `isRead`: Boolean (optional, default: false)

### `Report` Collection
-   `_id`: ObjectId
-   `reporterId`: ObjectId (refers to `User._id`)
-   `reportedId`: ObjectId (refers to `User._id`)
-   `reason`: String
-   `description`: String (optional)
-   `status`: String (`"pending"`, `"reviewed"`, `"resolved"`)
-   `createdAt`: Date

## 💻 Getting Started

### Prerequisites

-   Node.js (LTS version)
-   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/novaspark.git
    cd novaspark
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to see the application.

### Building for Production

```bash
npm run build
# or
yarn build
```
This will compile the application into the `dist` directory.

## 🌐 Deployment (Vercel)

This project is configured for seamless deployment to Vercel.

1.  **Install Vercel CLI (if you haven't already):**
    ```bash
    npm install -g vercel
    ```
2.  **Login to Vercel:**
    ```bash
    vercel login
    ```
3.  **Deploy your project:**
    ```bash
    vercel
    ```
    Follow the prompts. Vercel will automatically detect the Vite project and deploy it. Serverless functions in the `api` directory will also be deployed.

## 🖼️ Media Used

**Images:**
-   `https://images.pexels.com/photos/6833565/pexels-photo-6833565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`
-   `https://images.pexels.com/photos/6833569/pexels-photo-6833569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`
-   `https://images.pexels.com/photos/7339183/pexels-photo-7339183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`
-   `https://images.pexels.com/photos/6833567/pexels-photo-6833567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`
-   `https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`
-   `https://images.pexels.com/photos/3585092/pexels-photo-3585092.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`

**Videos:**
-   `https://videos.pexels.com/video-files/4232959/4232959-sd_960_540_24fps.mp4`
-   `https://videos.pexels.com/video-files/6833576/6833576-uhd_4096_2160_25fps.mp4`

## 🌟 Contributing

Contributions are welcome! If you have suggestions or want to improve the project, please open an issue or submit a pull request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).