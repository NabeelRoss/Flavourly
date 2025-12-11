# Flavourly Social Taste

Flavourly is a social dining application designed to connect food lovers. It allows users to swipe on restaurants, find dining partners with similar tastes, and share their culinary experiences.

## 🌟 Features

* **Social Feed:** Share food photos and reviews with your network.
* **Swipe & Match:** Swipe right on restaurants you love and get matched with users who share your taste.
* **Dining Profiles:** Detailed user profiles highlighting dietary preferences and favorite cuisines.
* **Restaurant Discovery:** Browse a curated list of restaurants with ratings, price ranges, and locations.
* **Real-time Matching:** Built-in logic to create matches when two users swipe right on each other.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), TypeScript
* **Styling:** Tailwind CSS, shadcn/ui
* **Backend:** Supabase (PostgreSQL, Auth, Realtime)
* **State Management:** TanStack Query (React Query)
* **Routing:** React Router

## 🚀 Getting Started

### Prerequisites

* Node.js (v18 or higher)
* npm or bun

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <YOUR_REPO_URL>
    cd flavourly
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    bun install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add your Supabase credentials:
    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

## 🗄️ Database Setup

This project uses **Supabase**. You will need to apply the database schema to your own project.

1.  Create a new project on [Supabase](https://supabase.com).
2.  Go to the **SQL Editor** in your Supabase dashboard.
3.  Copy the contents of `supabase/migrations` and run them to create the `profiles`, `restaurants`, `swipes`, `matches`, and `posts` tables.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
