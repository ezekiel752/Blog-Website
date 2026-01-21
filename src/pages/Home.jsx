import BlogList from "../components/BlogList";

const Home = ({ blogs, handleDelete}) => {


    return (
        <div className="home">
            <BlogList blogs={blogs} title="All Blogs!" handleDelete={handleDelete} />
        </div>
    );
}

export default Home;