import React from "react";
import { useDispatch } from "react-redux";
import { deleteBlog } from "../../Redux/BlogSlice";
import { toast } from "react-toastify";

const Deleteblog = ({ blogId }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    dispatch(deleteBlog(blogId));

    toast.success("Blog deleted successfully! 🗑️");
  };

  return (
    <button className="delete-blog-btn" onClick={handleDelete}>
     <i className="ri-delete-bin-7-line"></i>
    </button>
  );
};

export default Deleteblog;