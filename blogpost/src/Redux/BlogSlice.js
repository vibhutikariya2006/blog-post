import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"
import { act } from "react";
export const Blogpost = createAsyncThunk(
"users/blog",
async(_, thunkAPI)=>{
    try {
         const response = await axios.get(
        "https://dummyjson.com/posts"
      );
        console.log(response.data.posts);
        
        return response.data.posts
    } catch (error) {
        return thunkAPI.rejectWithValue(error?.response.message || "Failed To fetch Blog")
    }
}

);

export const Singleblogdetails = createAsyncThunk(
    "user/blogdetail",
    async (id, thunkAPI) => {
        try {
            // Get blogs already stored in Redux
            const state = thunkAPI.getState();

            const blogs = state.blogproduct.blogproduct;

            // Check if the blog already exists in Redux
            const localBlog = blogs.find(
                (blog) => String(blog.id) === String(id)
            );

            // If found, return the Redux blog
            if (localBlog) {
                console.log("Blog found in Redux:", localBlog);
                return localBlog;
            }

            // Otherwise fetch it from DummyJSON
            const response = await axios.get(
                `https://dummyjson.com/posts/${id}`
            );

            console.log("Blog fetched from API:", response.data);

            return response.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error?.response?.data?.message || "Failed to load post"
            );
        }
    }
);

const BlogSlice = createSlice({
    name:"user",
    initialState:{
        loading: false,
        blogproduct:[],
        error: null,
        singleblog:null,
        message: null,
    },
    reducers:{
      addBlog: (state, action) => {
      state.blogproduct.push(action.payload);
    },
     updateBlog: (state, action) => {
        const index = state.blogproduct.findIndex(
            (blog) => blog.id === action.payload.id
        );

        if (index !== -1) {
            state.blogproduct[index] = action.payload;
        }
    },

    deleteBlog: (state, action) => {
      state.blogproduct = state.blogproduct.filter(
        (blog) => blog.id !== action.payload
      );
    }},
    extraReducers: (builder)=>{
     builder
     .addCase(Blogpost.pending,(state)=>{
        state.loading = true;
     })
     .addCase(Blogpost.fulfilled, (state, action)=>{
        state.loading = false;
           const existingBlogs = state.blogproduct;

    const newApiBlogs = action.payload.filter(
        (apiBlog) =>
            !existingBlogs.some(
                (existingBlog) => existingBlog.id === apiBlog.id
            )
    );

    state.blogproduct = [
        ...existingBlogs,
        ...newApiBlogs
    ];
        state.message = action.payload;
     })
     .addCase(Blogpost.rejected, (state, action)=>{
      
        state.error = action.payload;
        state.message = action.payload

     })
     .addCase(Singleblogdetails.pending,(state)=>{
        state.loading = true;
     })
     .addCase(Singleblogdetails.fulfilled, (state, action)=>{
        state.loading = false;
        state.singleblog = action.payload;
        state.message = action.payload;
     })
     .addCase(Singleblogdetails.rejected, (state, action)=>{
        state.singleblog= null;
        state.error = action.payload;
        state.message = action.payload

     })
    }
})
export const { addBlog, updateBlog, deleteBlog } = BlogSlice.actions;
export default BlogSlice.reducer