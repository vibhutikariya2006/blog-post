# 📝 Blog Post Management System

A modern and responsive **Blog Post Management System** built with **React.js, Redux Toolkit, React Router DOM, Axios, and DummyJSON API**.

This project demonstrates **CRUD operations, API integration, global state management, dynamic routing, form handling, and responsive UI design**.

---

## 📌 Project Overview

The Blog Post Management System allows users to manage blog posts through a simple and professional interface.

Users can:

- 📝 View all blog posts
- 📖 Read individual blog posts
- ➕ Add new blogs
- ✏️ Edit existing blogs
- 🗑️ Delete blogs
- 🏷️ View blog tags
- 🔔 Receive toast notifications
- ⬅️➡️ Navigate between blogs
- 📱 Use the application on different screen sizes

---

## 🚀 Features

### 📝 Blog List

- Fetches blogs from DummyJSON API
- Displays blog title and content
- Displays blog tags
- Displays blog category
- Displays author information
- Responsive blog card layout
- Read More, Edit and Delete actions

### 📖 Blog Details

- Displays complete blog information
- Dynamic blog routing using blog ID
- Displays tags and reactions
- Previous and Next blog navigation

### ➕ Add Blog

Users can create a new blog by entering:

- Blog Title
- Blog Body
- Tags
- User ID

After adding a blog:

```text
Add Blog
   ↓
Form Submit
   ↓
Redux State Update
   ↓
Success Notification
   ↓
Blog List
```
---
### ✏️ Edit Blog

Users can edit an existing blog.
```text
Edit Blog
   ↓
Get Blog ID
   ↓
Load Existing Data
   ↓
Update Information
   ↓
Redux State Update
   ↓
Blog List
```
---
### 🗑️ Delete Blog

Users can delete a blog after confirmation.
```text
Delete
   ↓
Confirmation
   ↓
Redux State Update
   ↓
Blog Removed
   ↓
Updated Blog List
```
---
### 🛠️ Technologies Used
| Technology       | Purpose                     |
| ---------------- | --------------------------- |
| React.js         | Frontend Development        |
| JavaScript ES6+  | Application Logic           |
| HTML5            | Structure                   |
| CSS3             | Styling & Responsive Design |
| Redux Toolkit    | State Management            |
| React Redux      | Redux Integration           |
| React Router DOM | Navigation & Routing        |
| Axios            | API Requests                |
| React Toastify   | Notifications               |
| DummyJSON        | Mock API                    |
| Vite             | Development Tool            |
---
### 🧠 Redux Toolkit

Redux Toolkit is used to manage the global blog state.

Important Redux concepts used:
* configureStore()
* createSlice()
* createAsyncThunk()
* useSelector()
* useDispatch()

## Redux Flow
```text
              DummyJSON API
                    ↓
             createAsyncThunk
                    ↓
               Redux Store
                    ↓
                Blog Slice
                    ↓
              React Components
                    ↓
                Blog List
                    ↓
        ┌───────────┼───────────┐
        ↓           ↓           ↓
       Add         Edit       Delete
        ↓           ↓           ↓
        └───────────┼───────────┘
                    ↓
             Redux State
                    ↓
              Updated UI

```
---
### 🔄 CRUD Operations
| Operation   | Redux Function        | Description           |
| ----------- | --------------------- | --------------------- |
| Create      | `addBlog()`           | Adds a new blog       |
| Read        | `Blogpost()`          | Fetches all blogs     |
| Read Single | `Singleblogdetails()` | Fetches selected blog |
| Update      | `updateBlog()`        | Updates existing blog |
| Delete      | `deleteBlog()`        | Deletes a blog        |
---
### API Used

This project uses the DummyJSON Posts API.

* **Get All Blogs**
https://dummyjson.com/posts
* **Get Single Blog**
https://dummyjson.com/posts/{id}

---
### Live / Deploy Link

👉 Live Project:
https://github.com/vibhutikariya2006/blog-post

###  Project Explanation Video 
 
👉 Explanation Video: 
 https://drive.google.com/file/d/1Ue9KBSKBGazBr9jwDCLIR7Z1YXmWj96U/view?usp=sharing
 ---
 ## 🔹 Screenshots
👉 **Slider Screen Recording:**
https://drive.google.com/file/d/1zcB0Bik1eKjHcMvjvmGTSv22vcPWbc9f/view?usp=sharing

👉 **Application Screenshot**

![Blog Post Management System](./src/assets/Screenshot.png)
---

### 📂 Project Folder Structure
```text
blogpost/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   │
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   │
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   │
│   │   ├── Blogcard/
│   │   │   ├── Blog.jsx
│   │   │   └── Blog.css
│   │   │
│   │   └── DeleteBlog/
│   │       └── Deleteblog.jsx
│   │
│   ├── pages/
│   │   │
│   │   ├── Home/
│   │   │   ├── Blogdata.jsx
│   │   │   └── Blogdata.css
│   │   │
│   │   ├── AddBlog/
│   │   │    └── Addblog.jsx
│   │   │
│   │   ├── EditBlog/
│   │   │   └── Editblog.jsx
│   │   │
│   │   └── BlogDetails/
│   │       ├── Blogdetails.jsx
│   │       └── Blogdetails.css
│   │
│   ├── redux/
│   │   ├── store.js
│   │   └── BlogSlice.js
│   │
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---
### 🚀 Future Improvements
* 🔍 Search Blogs
* 🎯 Filter Blogs by Tags
* 📄 Pagination
* 🔐 Authentication
* 👤 User Profiles
* 💬 Comments
* ❤️ Like System
* 🔖 Bookmark Blogs
* 🗄️ Real Backend Database
* 🌙 Dark Mode
* ✍️ Rich Text Editor
* 📊 Admin Dashboard