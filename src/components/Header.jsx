import { PostBlogDialog } from "./PostBlog";

const NavBar = () => {
  return (
    <nav className="w-full text-black py-3 px-10 sticky top-0 z-50 bg-white rounded-b-2xl shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left - Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-bold tracking-wide">Blog</h1>
        </div>

        {/* Center - Navigation Links */}
        <div className="flex-1 flex justify-center">
          <ul className="flex gap-8 text-lg font-medium">
            <li>
              <a 
                href="/" 
                className="hover:text-blue-500 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="/about" 
                className="hover:text-blue-500 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="/saved" 
                className="hover:text-blue-500 transition-colors"
              >
                Saved
              </a>
            </li>
          </ul>
        </div>

        {/* Right - Create Post Button */}
        <div className="flex-shrink-0">
          <PostBlogDialog />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
