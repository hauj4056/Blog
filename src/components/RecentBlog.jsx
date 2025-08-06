import { useState } from "react";
import BlogCard from "./BlogCard";
import { blogData } from "../Data/constant";

const RecentBlog = () => {
  const [showAll, setShowAll] = useState(false);
  const blogsToShow = showAll ? blogData : blogData.slice(0, 3);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-8">Recent Blog Posts</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {blogsToShow.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      {blogData.length > 3 && (
        <div className="text-center pb-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentBlog;

