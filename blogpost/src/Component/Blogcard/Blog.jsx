import React, { useEffect } from 'react'
import {useDispatch, useSelector} from "react-redux"
import { Blogpost } from '../../Redux/BlogSlice';
import "./Blog.css"
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Deleteblog from '../Deleteblog/Deleteblog';

const Blog = ({blogproduct}) => {
  const navigate = useNavigate();
    
  return (
//     <div>
//         <article className="blog-card">

//       {/* Image */}
//       <div className="blog-card-image">
//         <img
//           src={blogproduct.image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643"}
//           alt={blogproduct.title}
//         />

//         <span className="blog-category">
//           {blogproduct.tags?.[0] || "Blog"}
//         </span>
//       </div>

//       {/* Content */}
//       <div className="blog-card-content">

//         <div className="blog-meta">
//           <span>📝  Blog</span>
//           <span>•</span>
//           <span>5 min read</span>
//         </div>

//         <h2 className="blog-title">
//           {blogproduct.title}
//         </h2>

//         <p className="blog-description">
//           {blogproduct.body}
//         </p>

//         {/* Tags */}
//         <div className="blog-tags">
//          {blogproduct.tags?.slice(0, 2).map((tag, index) => (
//     <span key={index}>
//         #{tag}
//     </span>
// ))}
//         </div>

//         {/* Footer */}
//         <div className="blog-card-footer">

//           <div className="blog-author">
//             <div className="author-avatar">
//               {blogproduct.title?.charAt(0).toUpperCase()}
//             </div>

//             <div>
//               <h4>Admin</h4>
//               <p>Author</p>
//             </div>
//           </div>

//           <Link to={`/blogdetails/${blogproduct.id}`} className="read-more">
//     Read More
//     <span>→</span>
//   </Link>
          
//            <button onClick={()=>{
//         navigate(`/editblog/${blogproduct.id}`)
//       }} className="edit-blog-btn">
//         Edit Blog
//       </button>
//         <Deleteblog blogId={blogproduct.id} />
//         </div>

//       </div>
//     </article>
      
//     </div>
   <article className="pro-blog-card">

      {/* IMAGE */}
      <div className="pro-blog-image">
        <img
          src={
            blogproduct.image ||
            "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
          }
          alt={blogproduct.title}
        />

        <span className="pro-blog-category">
          {blogproduct.tags?.[0] || "Blog"}
        </span>
      </div>


      {/* CONTENT */}
      <div className="pro-blog-content">

        {/* META */}
        <div className="pro-blog-meta">
          <span>📝 BLOG</span>
          <span>•</span>
          <span>5 MIN READ</span>
        </div>


        {/* TITLE */}
        <h2 className="pro-blog-title">
          {blogproduct.title}
        </h2>


        {/* DESCRIPTION */}
        <p className="pro-blog-description">
          {blogproduct.body}
        </p>


        {/* TAGS */}
        <div className="pro-blog-tags">
          {blogproduct.tags?.slice(0, 2).map((tag, index) => (
            <span key={index}>
              #{tag}
            </span>
          ))}
        </div>


        {/* FOOTER */}
        <div className="pro-blog-footer">

          {/* AUTHOR */}
          <div className="pro-blog-author">

            <div className="pro-author-avatar">
              {blogproduct.title?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h4>Admin</h4>
              <p>Author</p>
            </div>

          </div>


          {/* ACTIONS */}
          <div className="pro-blog-actions">

            <Link
              to={`/blogdetails/${blogproduct.id}`}
              className="pro-read-more"
            >
              Read More
              <span>→</span>
            </Link>


            <button
              className="pro-edit-btn"
              onClick={() => {
                navigate(`/editblog/${blogproduct.id}`);
              }}
            >
              <i className="ri-edit-line"></i>
            </button>


            <Deleteblog blogId={blogproduct.id} />

          </div>

        </div>

      </div>

    </article>
  )
}

export default Blog