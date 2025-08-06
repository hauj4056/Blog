import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <Link
      to={`/blog/${blog.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col"
    >
      {/* Blog Image */}
      <div className="w-full h-48 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Blog Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold mb-1 line-clamp-2 text-gray-900">
          {blog.title}
        </h2>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">
          {blog.content}
        </p>

        {/* Author & Date */}
        <div className="mt-auto flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <img
              src={blog.images}
              alt={blog.author}
              className="w-7 h-7 rounded-full"
            />
            <span>{blog.author}</span>
            <img src={blog.dot} alt="dot" className="w-1 h-1" />
          </div>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
