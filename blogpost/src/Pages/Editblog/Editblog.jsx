import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateBlog } from "../../Redux/BlogSlice";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const Editblog = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { blogproduct } = useSelector(
        (state) => state.blogproduct
    );

    const blog = blogproduct.find(
        (item) => String(item.id) === String(id)
    );

    const [formdata, setformdata] = useState({
        title: blog?.title || "",
        body: blog?.body || "",
        tags: blog?.tags?.join(", ") || "",
        views: blog?.views || 0,
        like: blog?.like || 0,
        dislike: blog?.dislike || 0,
    });

    const changeInputHandler = (e) => {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value,
        });
    };

    const formHandler = (e) => {
        e.preventDefault();

        const updatedBlog = {
            id: blog.id,
            ...formdata,

            tags: formdata.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag !== ""),
        };

        console.log("Updated Blog:", updatedBlog);

        dispatch(updateBlog(updatedBlog));

        navigate("/");
    };

    if (!blog) {
        return <h2>Blog not found</h2>;
    }

    return (
        <div>
            <h1>Edit Blog</h1>

            <form onSubmit={formHandler}>

                <div>
                    <label>Title</label>

                    <input
                        type="text"
                        name="title"
                        value={formdata.title}
                        onChange={changeInputHandler}
                    />
                </div>

                <div>
                    <label>Description</label>

                    <input
                        type="text"
                        name="body"
                        value={formdata.body}
                        onChange={changeInputHandler}
                    />
                </div>

                <div>
                    <label>Views</label>

                    <input
                        type="number"
                        name="views"
                        value={formdata.views}
                        onChange={changeInputHandler}
                    />
                </div>

                <div>
                    <label>Likes</label>

                    <input
                        type="number"
                        name="like"
                        value={formdata.like}
                        onChange={changeInputHandler}
                    />
                </div>

                <div>
                    <label>Dislikes</label>

                    <input
                        type="number"
                        name="dislike"
                        value={formdata.dislike}
                        onChange={changeInputHandler}
                    />
                </div>

                <div>
                    <label>Tags</label>

                    <input
                        type="text"
                        name="tags"
                        value={formdata.tags}
                        onChange={changeInputHandler}
                        placeholder="react, javascript, css"
                    />
                </div>

                <button type="submit" onClick={()=>{
                    toast.success("Blog updated successfully")
                }}>
                    Update Blog

                </button>

            </form>
        </div>
    );
};

export default Editblog;