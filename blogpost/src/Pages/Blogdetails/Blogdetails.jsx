import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Singleblogdetails } from '../../Redux/BlogSlice';
import "./Blogdetails.css"

const Blogdetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { singleblog, loading, error } = useSelector(
    (state) => state.blogproduct
  );

  useEffect(() => {
    dispatch(Singleblogdetails(id));
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="blog-details-loading">
        <div className="blog-loader"></div>
        <p>Loading article...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-details-error">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => navigate("/")}>
          Back to Blogs
        </button>
      </div>
    );
  }

  // IMPORTANT
  if (!singleblog) {
    return (
      <div className="blog-details-loading">
        <p>Loading blog...</p>
      </div>
    );
  }

  return (
    <main className="single-blog-page">

      <section className="single-blog-hero">
        <div className="single-blog-hero-overlay"></div>

        <div className="single-blog-hero-content">

          <span className="blog-category">
            {singleblog.tags?.[0] || "Technology"}
          </span>

          <h1>{singleblog.title}</h1>

          <div className="blog-meta">

            <div className="blog-author">
              <div className="author-avatar">
                B
              </div>

              <div>
                <span>Written by</span>
                <strong>Blog Author</strong>
              </div>
            </div>

            <div className="meta-divider"></div>

            <div>
              <span>Article</span>
              <strong>Blog #{singleblog.id}</strong>
            </div>

            <div className="meta-divider"></div>

            <div>
              <span>Views</span>
              <strong>{singleblog.views || 0}</strong>
            </div>

          </div>

        </div>
      </section>

      <section className="single-blog-container">

        <button
          className="back-blog-btn"
          onClick={() => navigate("/")}
        >
          ← Back to all blogs
        </button>

        <div className="single-blog-layout">

          <article className="single-blog-article">

            <div className="article-intro">
              <p>{singleblog.body}</p>
            </div>

            <div className="article-content">
              <h2>About this article</h2>

              <p>{singleblog.body}</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti similique voluptas perspiciatis sed excepturi esse distinctio ipsam minima culpa itaque dolores fugit, qui reiciendis sint voluptates consectetur officia corporis quasi.</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi recusandae dolorum consequuntur sequi reiciendis vitae accusamus harum officia possimus ullam voluptate blanditiis beatae aut minima sed explicabo, esse id atque!</p>
            </div>

            {singleblog.tags?.length > 0 && (
              <div className="blog-tags-section">

                <h3>Topics</h3>

                <div className="blog-tags">
                  {singleblog.tags.map((tag) => (
                    <span key={tag}>
                      #{tag}
                    </span>
                  ))}
                </div>

              </div>
            )}

            <div className="blog-engagement">

              <div>
                <span>👍</span>
                <strong>
                  {singleblog.reactions?.likes || 0}
                </strong>
                <small>Likes</small>
              </div>

              <div>
                <span>👎</span>
                <strong>
                  {singleblog.reactions?.dislikes || 0}
                </strong>
                <small>Dislikes</small>
              </div>

              <div>
                <span>👁</span>
                <strong>
                  {singleblog.views || 0}
                </strong>
                <small>Views</small>
              </div>

            </div>

          </article>

          <aside className="single-blog-sidebar">

            <div className="sidebar-card">

              <span className="sidebar-label">
                ARTICLE
              </span>

              <h3>
                Enjoyed this article?
              </h3>

              <p>
                Explore more interesting blogs and discover
                something new.
              </p>

              <button
                onClick={() => navigate("/")}
                className="explore-btn"
              >
                Explore More →
              </button>

            </div>

            <div className="sidebar-card stats-card">

              <h3>Article Stats</h3>

              <div className="stat-item">
                <span>Article ID</span>
                <strong>#{singleblog.id}</strong>
              </div>

              <div className="stat-item">
                <span>Views</span>
                <strong>{singleblog.views || 0}</strong>
              </div>

              <div className="stat-item">
                <span>Likes</span>
                <strong>
                  {singleblog.reactions?.likes || 0}
                </strong>
              </div>

            </div>

          </aside>

        </div>

        <div className="blog-navigation">
            
          <button
            onClick={() => {
              if (Number(id) > 1) {
                navigate(`/blogdetails/${Number(id) - 1}`);
              }
            }}
            disabled={Number(id) <= 1}
          >
            <span>←</span>

            <div>
              <small>Previous Article</small>
              <strong>Previous Blog</strong>
            </div>
          </button>

          <button
            onClick={() => {
              navigate(`/blogdetails/${Number(id) + 1}`);
            }}
          >
            <div>
              <small>Next Article</small>
              <strong>Next Blog</strong>
            </div>

            <span>→</span>
          </button>

        </div>

      </section>

    </main>
  );
};

export default Blogdetails