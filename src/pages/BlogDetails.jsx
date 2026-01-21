import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const BlogDetails = ({ blogs, handleDelete }) => {
  const [isAdmin, setIsAdmin] = useState(() => {
    const saveAdminStatus = localStorage.getItem("isAdmin")
    return saveAdminStatus === "true"
  })

  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find((blog) => blog.id === id);

  useEffect(() => {
    localStorage.setItem("isAdmin", isAdmin)
  }, [isAdmin]);

  if (!blog) {
    return (
      <div className="text-center text-lg sm:text-xl mt-10 px-4">
        Blog not found!
      </div>
    );
  }

  const handleDeleteClick = () => {
    handleDelete(blog.id);
    navigate("/");
  };

  const handleLogout = () => {
    setIsAdmin(false)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-0">
      <article>
        <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl text-[#5165d4] wrap-break-word">
          {blog.title}
        </h2>
        <p className="text-sm sm:text-base mb-4">Written by {blog.author}</p>
        <div className="my-5 sm:my-6 text-base sm:text-lg leading-relaxed whitespace-pre-wrap wrap-break-word">
          {blog.body}
        </div>
      </article>
      {!isAdmin ? (
        <button
          className="w-full sm:w-auto py-2.5 px-6 sm:py-3 sm:px-8 bg-[#5165d4] hover:bg-green-600 rounded-lg cursor-pointer transition-colors text-sm sm:text-base font-medium mt-4"
          onClick={() => setIsAdmin(true)}
        >
          Login as an Admin
        </button>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            className="w-full sm:w-auto py-2.5 px-6 sm:py-3 sm:px-8 bg-[#5165d4] hover:bg-red-600 rounded-lg cursor-pointer transition-colors text-sm sm:text-base font-medium mt-4"
            onClick={handleDeleteClick}
          >
            Delete Blog
          </button>
          <button
            className="w-full sm:w-auto py-2.5 px-6 sm:py-3 sm:px-8 bg-gray-600 hover:bg-gray-700 rounded-lg cursor-pointer transition-colors text-sm sm:text-base font-medium"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
