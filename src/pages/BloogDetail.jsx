// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom"; // ✅ Added import
// import EditDialog from "../pages/Edit"; // adjust if needed
// import { blogData } from "../Data/constant";
// // import { Bookmark, BookmarkCheck } from "lucide-react";


// function BloogDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [blogs, setBlogs] = useState(blogData);
//   const [isBookmarked, setIsBookmarked] = useState(false);

//   // Find the blog matching the id param (convert to string for safety)
//   const blog = blogs.find((b) => b.id.toString() === id);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("savedBlogs")) || [];
//     setIsBookmarked(saved.includes(id.toString())); // ✅ Ensure string match
//   }, [id]);

//   const handleSave = (updatedBlog) => {
//     const updated = blogs.map((b) =>
//       b.id === updatedBlog.id ? updatedBlog : b
//     );
//     setBlogs(updated);
//     alert("Blog updated!");
//   };

//   const handleDelete = (blogId) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete?");
//     if (!confirmDelete) return;
//     const updated = blogs.filter((b) => b.id !== blogId);
//     setBlogs(updated);
//     alert("Deleted blog");
//     navigate("/");
//   };

//   const handleBookmark = (blogId) => {
//     const saved = JSON.parse(localStorage.getItem("savedBlogs")) || [];
//     if (saved.includes(blogId.toString())) {
//       const updated = saved.filter((savedId) => savedId !== blogId.toString());
//       localStorage.setItem("savedBlogs", JSON.stringify(updated));
//       setIsBookmarked(false);
//       alert("Removed from saved");
//     } else {
//       localStorage.setItem(
//         "savedBlogs",
//         JSON.stringify([...saved, blogId.toString()])
//       );
//       setIsBookmarked(true);
//       alert("Saved blog");
//     }
//   };

//   if (!blog)
//     return <p className="text-center text-red-600 mt-10">Blog not found</p>;

//   return (
//     <div className="max-w-4xl mx-auto p-6 space-y-8 bg-white rounded-lg shadow-md">
//       {/* Edit/Delete/Bookmark buttons */}
//       <div className="flex justify-end space-x-4">
//         <EditDialog
//           blog={blog}
//           onSave={handleSave}
//           onDelete={handleDelete}
//           onBookmark={() => handleBookmark(blog.id)} // ✅ Fixed red line
//           iconClassName="text-black w-6 h-6"
//         />

//         {/* ✅ Black Bookmark Toggle Icon */}
//   {/* {isBookmarked ? (
//     <BookmarkCheck
//       className="w-6 h-6 cursor-pointer text-black"
//       onClick={() => handleBookmark(blog.id)}
//     />
//   ) : (
//     <Bookmark
//       className="w-6 h-6 cursor-pointer text-black"
//       onClick={() => handleBookmark(blog.id)}
//     />
//   )} */}
//       </div>

//       {/* Blog Content */}
//       <h1 className="text-4xl font-extrabold text-gray-900">{blog.title}</h1>

//       <img
//         src={blog.image}
//         alt={blog.title}
//         className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-lg shadow-lg"
//       />

//       <p className="text-gray-700 text-lg leading-relaxed">
//         {blog.description}
//       </p>
//     </div>
//   );
// }

// export default BloogDetail;

import { useAtom } from "jotai";
import { blogsAtom, savedIdsAtom, syncBookmarksAtom } from "../Atome/BookmarksAtoms";
import { useParams, useNavigate } from "react-router-dom";
import EditDialog from "../pages/Edit";
import { useMemo } from "react";

function BloogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blogs, setBlogs] = useAtom(blogsAtom);
  const [savedIds] = useAtom(savedIdsAtom);
  const [, setSyncedBookmarks] = useAtom(syncBookmarksAtom);

  // ✅ Find the current blog
  const blog = useMemo(
    () => blogs.find((b) => b.id.toString() === id),
    [blogs, id]
  );

  // ✅ Check if bookmarked
  // const isBookmarked = savedIds.includes(id.toString());

  const handleSave = (updatedBlog) => {
    setBlogs((prev) =>
      prev.map((b) => (b.id === updatedBlog.id ? updatedBlog : b))
    );
    alert("Blog updated!");
  };

  const handleDelete = (blogId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    setBlogs((prev) => prev.filter((b) => b.id !== blogId));
    alert("Deleted blog");
    navigate("/");
  };

  const handleBookmark = (blogId) => {
    const blogIdStr = blogId.toString();
    if (savedIds.includes(blogIdStr)) {
      setSyncedBookmarks(savedIds.filter((id) => id !== blogIdStr));
      alert("Removed from saved");
    } else {
      setSyncedBookmarks([...savedIds, blogIdStr]);
      alert("Saved blog");
    }
  };

  if (!blog)
    return <p className="text-center text-red-600 mt-10">Blog not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 bg-white rounded-lg shadow-md">
      {/* Edit/Delete/Bookmark buttons */}
      <div className="flex justify-end space-x-4">
        <EditDialog
          blog={blog}
          onSave={handleSave}
          onDelete={handleDelete}
          onBookmark={() => handleBookmark(blog.id)}
          iconClassName="text-black w-6 h-6"
        />
      </div>

      {/* Blog Content */}
      <h1 className="text-4xl font-extrabold text-gray-900">{blog.title}</h1>

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-lg shadow-lg"
      />

      <p className="text-gray-700 text-lg leading-relaxed">
        {blog.description}
      </p>
    </div>
  );
}

export default BloogDetail;
