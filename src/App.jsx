import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Create from "./pages/Create";
import BlogDetails from "./pages/BlogDetails";
import { blogData } from "./data/blogData";
import { useEffect, useState } from "react";
import NotFound from "./pages/NotFound";

function App() {
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem("blogs");
    return savedBlogs ? JSON.parse(savedBlogs) : blogData
  });

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs))
  })

  const handleDelete = (id) => {
    const newBlogs = blogs.filter((blog) => blog.id !== id);
    setBlogs(newBlogs);
  };

  const handleAddition = (newBlog) => {
    // Generate a unique ID (you can use a better method like uuid)
    const blogWithId = {
      ...newBlog,
      id: Math.random().toString(36).substr(2, 9),
    };
    // setBlogs([blogWithId, ...blogs]); // Adds to the beginning
    // OR
    setBlogs([...blogs, blogWithId]); // Adds to the end
  };

  return (
    <div className="App text-white min-h-screen">
      <Navbar />
      <div className="content max-w-7xl mx-auto my-6 px-4 sm:px-6 md:my-10 lg:px-8">
        <Routes>
          <Route
            path="/"
            element={<Home blogs={blogs} handleDelete={handleDelete} />}
          />
          <Route path="/create" element={<Create handleAddition={handleAddition} />} />
          <Route
            path="/blogs/:id"
            element={<BlogDetails blogs={blogs} handleDelete={handleDelete} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
