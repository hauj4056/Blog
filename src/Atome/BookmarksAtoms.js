import { atom } from "jotai";
import { blogData } from "../Data/constant";

export const blogsAtom = atom(blogData);

export const savedIdsAtom = atom(
  JSON.parse(localStorage.getItem("savedBlogs")) || []
);

export const syncBookmarksAtom = atom(
  (get) => get(savedIdsAtom),
  (get, set, newBookmarks) => {
    set(savedIdsAtom, newBookmarks);
    localStorage.setItem("savedBlogs", JSON.stringify(newBookmarks));
  }
);

// ✅ Derived atom for saved blogs
export const savedBlogsAtom = atom((get) => {
  const blogs = get(blogsAtom);
  const savedIds = get(savedIdsAtom);
  return blogs.filter((b) => savedIds.includes(b.id.toString()));
});
