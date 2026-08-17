import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addBlog } from '../../Redux/BlogSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Addblog = () => {
    const dispatch = useDispatch();
    const {blogproduct} = useSelector((state)=>state.blogproduct)
    const [formdata, setformdata] = useState({
        title:"",
        body:"",
        tags: "",
        views:0,
        like:0,
        dislike:0,
    })
    const navigate = useNavigate();
    const [error, seterror] = useState({});
    // const changeInputHandler = (e)=>{
    //     const { name, value } = e.target;

    // if (name === "tags") {
    //   const tagarray = value
    //     .split(",")
    //     .map((tag) => tag.trim())
    //     .filter((tag) => tag !== "");

    //   setformdata({
    //     ...formdata,
    //     tags: tagarray,
    //   });
    // } else {
    //   setformdata({
    //     ...formdata,
    //     [name]: value,
    //   });
    // }
    // }
    const changeInputHandler = (e)=>{
        setformdata({...formdata, [e.target.name]: e.target.value})
    }
   
  const formHandler = (e) => {
    e.preventDefault();

    const newBlog = {
        id: blogproduct.length +1,
        ...formdata,
        tags: formdata.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter((tag) => tag !== ""),
    };

    console.log(newBlog);

    dispatch(addBlog(newBlog));
    navigate("/");
};
  return (
    <div>
        <form action="" onSubmit={formHandler}  >
              <div>
                <label htmlFor="title">Title</label>
                 <input type="text"  maxLength={100} id="title"   name="title"
            onChange={changeInputHandler}
            value={formdata.title}/>
              </div>
              <div>
                <label htmlFor="body">Description</label>
                 <input type="text"  maxLength={500} id="body" name="body"
            onChange={changeInputHandler}
            value={formdata.body}/>
              </div>
              <div>
                <label htmlFor="view">Views</label>
                 <input type="tel"  pattern="[0-9]+" id="view" name="views"
            onChange={changeInputHandler}
            value={formdata.views}/>
              </div>
              <div>
                <label htmlFor="like">Likes</label>
                 <input type="tel"  pattern="[0-9]+" id="like" name="like"
            onChange={changeInputHandler}
            value={formdata.like}/>
              </div>
              <div>
                <label htmlFor="dislike">Dislike</label>
                 <input type="tel"  pattern="[0-9]+" id="dislike" name="dislike"
            onChange={changeInputHandler}
            value={formdata.dislike}/>
              </div>
              <div>
                <label htmlFor="tag">Tags</label>
                 <input type="text" id="tags" name="tags"
            onChange={changeInputHandler} 
            value={formdata.tags}/>
              </div>
              
              <button type="submit" onClick={()=>{toast.success("Blog added successfully ")}}>Submit</button>
        </form>
    </div>
  )
}

export default Addblog