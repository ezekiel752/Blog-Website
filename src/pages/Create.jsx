import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = ({ handleAddition }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBlog = { title, body, author };
    handleAddition(newBlog)

    navigate('/')
  }

  return (
    <div className="max-w-2xl w-full my-0 mx-auto px-4 sm:px-0">
      <h2 className="text-2xl sm:text-3xl text-[#5165d4] text-center mb-6">
        Add a New Blog
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            className="text-left block mb-2 text-sm sm:text-base"
            htmlFor="title"
          >
            Blog title:
          </label>
          <input
            className="w-full py-2 px-3 sm:py-2.5 sm:px-4 border border-solid border-[#ddd] box-border block rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5165d4]"
            name="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label
            className="text-left block mb-2 text-sm sm:text-base"
            htmlFor="body"
          >
            Blog body:
          </label>
          <textarea
            className="w-full py-2 px-3 sm:py-2.5 sm:px-4 border border-solid border-[#ddd] box-border block rounded-lg min-h-30 sm:min-h-37.5 focus:outline-none focus:ring-2 focus:ring-[#5165d4] resize-y"
            name="body"
            type="text"
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
          ></textarea>
        </div>

        <div>
          <label className="text-left block" htmlFor="author">
            Blog author:
          </label>
          <input
            className="w-full py-2 px-3 sm:py-2.5 sm:px-4 border border-solid border-[#ddd] box-border block rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5165d4]"
            name="author"
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <button
          className="w-full sm:w-auto bg-[#5165d4] text-white py-2.5 px-6 sm:py-3 sm:px-8 rounded-lg cursor-pointer hover:bg[#4154c3] transition-colors text-sm sm:text-base font-medium mt-4"
          type="submit"
        >
          Add Blog
        </button>
      </form>
    </div>
  );
};

export default Create;
