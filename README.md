# Rick & Morty Explorer

A web application built with **React + Vite** that consumes the [Rick and Morty API](https://rickandmortyapi.com/) to list, search, and explore characters from the show.

This project was originally designed in class to consume the **PokéAPI**, but I decided to adapt it to the **Rick and Morty** universe.

---

## 🚀 Features

- 📋 Character listing with name, species, status, and last known location.
- 🔍 Real-time search (with debounce) to filter characters by name.
- ↔️ Pagination to browse through all API results.
- 👤 Detail page for each character with extended information.
- 🎨 UI styled with **Tailwind CSS**.
- ⚡ Configured with **Vite** for fast development.

---

## 🛠️ Tech Stack

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 📦 Installation and Usage

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
npm install

---

## Run in development mode:

npm run dev

---

📂 Project Structure

src/
  api/              # Rick and Morty API client
  components/       # Reusable components (Header, Footer, Card, SearchBar)
  pages/            # Pages (CharactersPage, CharacterDetailPage)
  App.jsx           # Main routes
  main.jsx          # App entry point

👨‍🏫 Credits

Class project adapted by Juan Carlos Moreno using the Rick and Morty API.

