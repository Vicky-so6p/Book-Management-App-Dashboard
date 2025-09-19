# Book Management Dashboard 📖

A dynamic and feature-rich single-page application for managing a book inventory. This project was built with React.js and Material UI, featuring a full suite of CRUD operations, a mock API backend, and a sophisticated, user-customizable interface designed with a "Light & Dark Academia" aesthetic.

**[Insert a high-quality screenshot or GIF of the final application here. The grid view in dark mode would look great!]**

---

## ✨ Features

This application is fully-featured and includes:

* **Full CRUD Functionality**: Create, Read, Update, and Delete books from the inventory.
* **Dual View Modes**: Seamlessly switch between a visually-rich **Grid View** and a data-dense **Table View**.
* **Sophisticated Theming**: Toggle between a custom-designed **Light** and **Dark** theme.
* **Real-time Search & Filtering**: Instantly search for books by title or author, and filter the results by genre or status.
* **Client-side Pagination**: The table view includes robust pagination to handle large datasets gracefully.
* **Modern Data Fetching**: Uses **React Query** for efficient data fetching, caching, and automatic UI updates after mutations.
* **User-Friendly Forms**: A single, reusable modal for adding and editing books, complete with validation using **React Hook Form**.
* **Toast Notifications**: Informative feedback for all user actions (Add, Edit, Delete) using **React Hot Toast**.
* **Polished UI Components**: Includes color-coded **Status Chips** and book cover thumbnails in both views for improved scannability.
* **Fully Responsive Design**: A seamless experience on all screen sizes, from mobile to desktop.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Vite
* **UI Library:** Material UI (MUI)
* **Data Fetching & State Management:** React Query (TanStack Query)
* **Form Management:** React Hook Form
* **Notifications:** React Hot Toast
* **Mock API:** `json-server`

---

## 🚀 How to Run This Project

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  In a separate terminal, start the mock API server:
    ```bash
    npm run server
    ```
4.  In another terminal, start the React application:
    ```bash
    npm run dev
    ```

The app will be running on `http://localhost:5173` and the API server will be on `http://localhost:3001`.