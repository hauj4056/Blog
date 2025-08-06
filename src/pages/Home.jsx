import Hero from "../components/Hero";
import React from 'react'
import BlogCard from "../components/BlogCard";
import RecentBlog from "../components/RecentBlog";
const Home = () => {
  return (
    <div>
      <Hero />
      <RecentBlog />
    </div>
  );
};

export default Home;
