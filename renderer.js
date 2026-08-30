// =====================================================================
// renderer.js - FEED PAGE
// =====================================================================

const feedContainer = document.getElementById("feedContainer");

const createPostBtn = document.getElementById("createPostBtn");

const scholarshipBtn = document.getElementById("scholarshipBtn");

const jobsBtn = document.getElementById("jobsBtn");

// ================================================================
// Navigation
// ================================================================

createPostBtn.addEventListener("click", () => {
  window.location.href = "createpost.html";
});

scholarshipBtn.addEventListener("click", () => {
  window.location.href = "scholarship.html";
});

jobsBtn.addEventListener("click", () => {
  window.location.href = "jobs.html";
});

// ================================================================
// Load posts when page opens
// ================================================================

loadPosts();

// ================================================================
// Get posts from main process
// ================================================================

async function loadPosts() {
  const result = await window.campusAPI.getPosts();

  feedContainer.innerHTML = "";

  if (!result.success || result.posts.length === 0) {
    const emptyMessage = document.createElement("p");

    emptyMessage.textContent = "No posts available yet.";

    emptyMessage.className = "empty-message";

    feedContainer.appendChild(emptyMessage);

    return;
  }

  result.posts.forEach((post) => {
    createPostCard(post);
  });
}

// ================================================================
// Create a post card
// ================================================================

function createPostCard(post) {
  const card = document.createElement("div");

  card.className = "post-card";

  // ------------------------------------------------------------
  // Top section
  // ------------------------------------------------------------

  const postTop = document.createElement("div");

  postTop.className = "post-top";

  // ------------------------------------------------------------
  // User information
  // ------------------------------------------------------------

  const userSection = document.createElement("div");

  userSection.className = "post-user";

  const profileImage = document.createElement("img");

  profileImage.src = post.userProfile;

  profileImage.className = "profile-image clickable-profile";
  profileImage.addEventListener("click", () => {
    window.location.href = "profile.html?id=" + post.userId;
  });

  const userInfo = document.createElement("div");

  const name = document.createElement("h3");

  name.textContent = post.userName;
  name.className = "clickable-profile";

  name.addEventListener("click", () => {
    window.location.href = "profile.html?id=" + post.userId;
  });

  const date = document.createElement("p");

  date.textContent = new Date(post.createdAt).toLocaleString();

  userInfo.appendChild(name);

  userInfo.appendChild(date);

  userSection.appendChild(profileImage);

  userSection.appendChild(userInfo);

  // ------------------------------------------------------------
  // Three dot menu
  // ------------------------------------------------------------

  const menuContainer = document.createElement("div");

  menuContainer.className = "post-menu";

  const menuButton = document.createElement("button");

  menuButton.className = "menu-button";

  menuButton.textContent = "⋮";

  const menu = document.createElement("div");

  menu.className = "post-menu-options hidden";

  const editButton = document.createElement("button");

  editButton.textContent = "Edit";

  const deleteButton = document.createElement("button");

  deleteButton.textContent = "Delete";

  menu.appendChild(editButton);

  menu.appendChild(deleteButton);

  menuContainer.appendChild(menuButton);

  menuContainer.appendChild(menu);

  // ------------------------------------------------------------
  // Three dot button
  // ------------------------------------------------------------

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();

    menu.classList.toggle("hidden");
  });

  // ------------------------------------------------------------
  // Edit post
  // ------------------------------------------------------------

  editButton.addEventListener("click", () => {
    const postData = {
      id: post.id,

      content: post.content,

      imageUrl: post.imageUrl,

      postType: post.postType,
    };

    localStorage.setItem("editPost", JSON.stringify(postData));

    window.location.href = "createpost.html";
  });

  // ------------------------------------------------------------
  // Delete post
  // ------------------------------------------------------------

  deleteButton.addEventListener("click", async () => {
    const confirmDelete = confirm("Are you sure you want to delete this post?");

    if (!confirmDelete) {
      return;
    }

    const result = await window.campusAPI.deletePost(post.id);

    if (result.success) {
      card.remove();
    } else {
      alert("Failed to delete post: " + result.error);
    }
  });

  postTop.appendChild(userSection);

  postTop.appendChild(menuContainer);

  // ------------------------------------------------------------
  // Post type
  // ------------------------------------------------------------

  const type = document.createElement("span");

  type.className = "post-type";

  type.textContent = post.postType;

  // ------------------------------------------------------------
  // Content
  // ------------------------------------------------------------

  const content = document.createElement("p");

  content.className = "post-content";

  content.textContent = post.content;

  // ------------------------------------------------------------
  // Image
  // ------------------------------------------------------------

  if (post.imageUrl) {
    const image = document.createElement("img");

    image.src = post.imageUrl;

    image.className = "post-image";

    card.appendChild(image);
  }

  // ------------------------------------------------------------
  // React and Comment buttons
  // ------------------------------------------------------------

  const actions = document.createElement("div");

  actions.className = "post-actions";

  const reactBtn = document.createElement("button");

  reactBtn.textContent = "React (" + post.reactions + ")";

  const commentBtn = document.createElement("button");

  commentBtn.textContent = "Comment (" + post.comments.length + ")";

  actions.appendChild(reactBtn);

  actions.appendChild(commentBtn);

  // ------------------------------------------------------------
  // Comment section
  // ------------------------------------------------------------

  const commentSection = document.createElement("div");

  commentSection.className = "comment-section hidden";

  const commentInput = document.createElement("input");

  commentInput.placeholder = "Write a comment...";

  const commentSubmit = document.createElement("button");

  commentSubmit.textContent = "Comment";

  commentSection.appendChild(commentInput);

  commentSection.appendChild(commentSubmit);

  // ------------------------------------------------------------
  // Existing comments
  // ------------------------------------------------------------

  const commentsList = document.createElement("div");

  commentsList.className = "comments-list";

  post.comments.forEach((comment) => {
    const commentElement = document.createElement("p");

    commentElement.textContent = comment.userName + ": " + comment.comment;

    commentsList.appendChild(commentElement);
  });

  commentSection.appendChild(commentsList);

  // ------------------------------------------------------------
  // React button
  // ------------------------------------------------------------

  reactBtn.addEventListener("click", async () => {
    const result = await window.campusAPI.reactPost(post.id);

    if (result.success) {
      reactBtn.textContent = "React (" + result.reactions + ")";
    }
  });

  // ------------------------------------------------------------
  // Comment button
  // ------------------------------------------------------------

  commentBtn.addEventListener("click", () => {
    commentSection.classList.toggle("hidden");

    commentInput.focus();
  });

  // ------------------------------------------------------------
  // Submit comment
  // ------------------------------------------------------------

  commentSubmit.addEventListener("click", async () => {
    const comment = commentInput.value.trim();

    if (!comment) {
      return;
    }

    const result = await window.campusAPI.addComment({
      postId: post.id,

      comment: comment,
    });

    if (result.success) {
      const newComment = document.createElement("p");

      newComment.textContent =
        result.comment.userName + ": " + result.comment.comment;

      commentsList.appendChild(newComment);

      commentInput.value = "";

      const currentCommentCount = commentsList.children.length;

      commentBtn.textContent = "Comment (" + currentCommentCount + ")";
    }
  });

  // ------------------------------------------------------------
  // Add everything to card
  // ------------------------------------------------------------

  card.appendChild(postTop);

  card.appendChild(type);

  card.appendChild(content);

  card.appendChild(actions);

  card.appendChild(commentSection);

  feedContainer.appendChild(card);
}
