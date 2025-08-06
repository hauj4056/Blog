import { useAtom } from "jotai";
import { savedBlogsAtom } from "../Atome/BookmarksAtoms";
import { Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Saved() {
  const [savedBlogs] = useAtom(savedBlogsAtom); // ✅ Jotai replaces state+effect
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Bookmark className="text-black w-7 h-7" />
        Saved Blogs
      </h1>

      {/* No saved blogs */}
      {savedBlogs.length === 0 ? (
        <p className="text-gray-500">You haven’t saved any blogs yet.</p>
      ) : (
        <div className="flex flex-col space-y-12">
          {savedBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow p-6 space-y-4 hover:shadow-lg transition relative"
            >
              {/* Bookmark Icon (outline only) */}
              <div className="absolute top-4 right-4 bg-white rounded-full p-1 shadow">
                <Bookmark
                  className="w-5 h-5 text-black"
                  strokeWidth={2}
                  fill="none"
                />
              </div>

              {/* Author (image + name) */}
              <div className="flex items-center gap-3">
                {blog.profile && (
                  <img
                    src={blog.profile}
                    alt={blog.author}
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                )}
                <div className="text-sm text-gray-600">
                  <p className="font-semibold">{blog.author}</p>
                  <p className="text-xs">
                    {blog.createdAt
                      ? `Posted on ${blog.createdAt.slice(0, 10)}`
                      : "No date"}
                  </p>
                </div>
              </div>

              {/* Title */}
              <h2
                className="text-xl font-bold text-gray-900 cursor-pointer"
                onClick={() => navigate(`/blog/${blog.id}`)}
              >
                {blog.title}
              </h2>

              {/* Image */}
              <div className="rounded-xl overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              {/* Description with Read More */}
              <p className="text-gray-700 text-sm leading-relaxed">
                {blog.description}{" "}
                <span
                  onClick={() => navigate(`/blog/${blog.id}`)}
                  className="text-blue-600 hover:underline cursor-pointer font-medium"
                >
                  Read more
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
