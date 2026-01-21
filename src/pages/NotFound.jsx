import { useNavigate } from "react-router-dom"

const NotFound = () => {
    const navigate = useNavigate()
  return (
    <div className="text-center mt-10 sm:mt-20 px-4">
      <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#5165d4] mb-4">
        404
      </h2>
      <p className="text-xl sm:text-2xl mb-6">Page not found</p>
      <button onClick={() => navigate("/")} className="bg-[#5165d4] text-white py-2.5 px-6 sm:py-3 sm:px-8 rounded-lg hover:bg-[#4154c3] transition-colors ">Go Home</button>
    </div>
  );
}

export default NotFound
