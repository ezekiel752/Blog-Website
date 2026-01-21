import { Link } from "react-router-dom";

const BlogList = ({ blogs, title }) => {
    return (
      <div className="w-full">
        <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">{title}</h2>
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              className="py-3 px-4 sm:py-4 sm:px-6 my-5 mx-0 border-b-[#444444] border-b hover:shadow-lg transition-shadow"
              key={blog.id}
            >
              <Link to={`/blogs/${blog.id}`}>
                <h2 className="text-xl sm:text-2xl text-[#5165d4] mb-2 hover:underline wrap-break-word">{blog.title}</h2>
                <p className="text-sm sm:text-base">Written by {blog.author}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
}

export default BlogList
