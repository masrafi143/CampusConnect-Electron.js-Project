// =====================================================================
// createpost.js
// =====================================================================

const contentInput = document.getElementById("contentInput");

const imageInput = document.getElementById("imageInput");

const postTypeInput = document.getElementById("postTypeInput");

const postBtn = document.getElementById("postBtn");

const backBtn = document.getElementById("backBtn");

const status = document.getElementById("status");

const formTitle = document.getElementById("formTitle");

// ================================================================
// Check whether we are editing a post
// ================================================================

let editPost = null;

const savedPost = localStorage.getItem("editPost");

if (savedPost) {
  editPost = JSON.parse(savedPost);

  // Put existing information into the form

  contentInput.value = editPost.content;

  imageInput.value = editPost.imageUrl;

  postTypeInput.value = editPost.postType;

  // Change page title

  formTitle.textContent = "Edit Post";

  // Change button text

  postBtn.textContent = "Update Post";

  // Remove the stored data

  localStorage.removeItem("editPost");
}

// ================================================================
// Back to feed
// ================================================================

backBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

// ================================================================
// Post / Update Post
// ================================================================

postBtn.addEventListener("click", async () => {
  const content = contentInput.value.trim();

  const imageUrl = imageInput.value.trim();

  const postType = postTypeInput.value;

  // ------------------------------------------------------------
  // Check content
  // ------------------------------------------------------------

  if (!content) {
    status.textContent = "Please write something in the post.";

    return;
  }

  // ------------------------------------------------------------
  // UPDATE EXISTING POST
  // ------------------------------------------------------------

  if (editPost) {
    const result = await window.campusAPI.updatePost({
      id: editPost.id,

      content: content,

      imageUrl: imageUrl,

      postType: postType,
    });

    if (result.success) {
      status.textContent = "Post updated successfully!";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    } else {
      status.textContent = "Failed to update post: " + result.error;
    }

    return;
  }

  // ------------------------------------------------------------
  // CREATE NEW POST
  // ------------------------------------------------------------

  const result = await window.campusAPI.createPost({
    content: content,

    imageUrl: imageUrl,

    postType: postType,
  });

  if (result.success) {
    status.textContent = "Post created successfully!";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  } else {
    status.textContent = "Failed to create post: " + result.error;
  }
});
