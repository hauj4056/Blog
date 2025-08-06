import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Edit2, Trash2, Bookmark } from "lucide-react";

function EditDialog({ blog, onSave, onDelete, onBookmark }) {
  const [open, setOpen] = useState(false);

  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [profile, setProfile] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  // ✅ Track which icon was clicked
  const [activeAction, setActiveAction] = useState(null); // "edit" | "delete" | "bookmark"

  useEffect(() => {
    if (blog && open) {
      setAuthor(blog.author || "");
      setDate(blog.createdAt ? blog.createdAt.slice(0, 10) : "");
      setProfile(blog.profile || "");
      setTitle(blog.title || "");
      setDescription(blog.description || "");
      setContent(blog.content || "");
    }
  }, [blog, open]);

  const handleSave = () => {
    const updatedBlog = {
      ...blog,
      author,
      createdAt: date,
      profile,
      title,
      description,
      content,
    };
    onSave(updatedBlog);
    setActiveAction("edit"); // ✅ Change Edit icon color after saving
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Icon Buttons */}
      <div className="fixed top-20 right-4 flex gap-3 z-50">
        {/* Edit Button */}
        <DialogTrigger asChild>
          <button
            className="p-2 bg-white rounded-full shadow hover:bg-gray-200 transition"
            onClick={() => setActiveAction("edit")}
          >
            <Edit2
              className={`w-6 h-6 ${
                activeAction === "edit" ? "text-green-600" : "text-black"
              }`}
            />
          </button>
        </DialogTrigger>

        {/* Delete Button */}
        <button
          onClick={() => {
            onDelete(blog.id);
            setActiveAction("delete");
          }}
          className="p-2 bg-white rounded-full shadow hover:bg-gray-200 transition"
          title="Delete blog"
          aria-label="Delete blog"
        >
          <Trash2
            className={`w-6 h-6 ${
              activeAction === "delete" ? "text-green-600" : "text-black"
            }`}
          />
        </button>

        {/* Bookmark Button */}
        <button
          onClick={() => {
            onBookmark(blog.id);
            setActiveAction("bookmark");
          }}
          className="p-2 bg-white rounded-full shadow hover:bg-gray-200 transition"
          title="Bookmark blog"
          aria-label="Bookmark blog"
        >
          <Bookmark
            className={`w-6 h-6 ${
              activeAction === "bookmark" ? "text-green-600" : "text-black"
            }`}
          />
        </button>
      </div>

      {/* Edit Dialog */}
      <DialogContent className="bg-white max-w-xl w-full max-h-[90vh] overflow-y-auto rounded-xl px-6 py-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Edit Your Post
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="author">Full Name</Label>
              <Input
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Full Name"
                className="bg-white border border-gray-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-white border border-gray-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile">Profile Link</Label>
            <Input
              id="profile"
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
              placeholder="https://www.example.com"
              className="bg-white border border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="bg-white border border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="bg-white border border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your blog content here..."
              className="min-h-[200px] bg-white border border-gray-300"
            />
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            className="border-red-700 bg-red-700 text-white hover:bg-gray-100 hover:text-black px-6"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            className="bg-black text-white hover:bg-gray-900 px-6"
            onClick={handleSave}
          >
            Post
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default EditDialog;
