import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Blogpost } from "../../Redux/BlogSlice";
import { Link, useNavigate } from "react-router-dom";
import Blog from "../../Component/Blogcard/Blog";
import "./Blogdata.css"


const Blogdata = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { blogproduct, loading, error } = useSelector(
    (state) => state.blogproduct
  );

  useEffect(() => {
    if (blogproduct.length === 0) {
        dispatch(Blogpost());
    }
}, [dispatch, blogproduct.length]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="Blog-post-card">
      {blogproduct.map((blog) => (
        <Blog  blogproduct={blog} />
      ))}
     
    </div>
  );
};

export default Blogdata;