// =====================================================================
// profile.js
// =====================================================================

const profileImage =
  document.getElementById('profileImage');

const profileName =
  document.getElementById('profileName');

const profileDepartment =
  document.getElementById('profileDepartment');

const profileUniversity =
  document.getElementById('profileUniversity');

const profileBio =
  document.getElementById('profileBio');

const profileEmail =
  document.getElementById('profileEmail');

const myPostsContainer =
  document.getElementById('myPostsContainer');

const backBtn =
  document.getElementById('backBtn');


// ================================================================
// Back to Feed
// ================================================================

backBtn.addEventListener('click', () => {

  window.location.href =
    'index.html';

});


// ================================================================
// Load Profile
// ================================================================

loadProfile();


async function loadProfile() {

  const urlParams =
    new URLSearchParams(window.location.search);

  const userId =
    urlParams.get('id');


  const result =
    await window.campusAPI.getProfile(userId);


  if (!result.success) {

    profileName.textContent =
      'Profile not found';

    return;

  }


  const profile =
    result.profile;


  // ------------------------------------------------------------
  // Show profile information
  // ------------------------------------------------------------

  profileImage.src =
    profile.profileImage;

  profileName.textContent =
    profile.userName;

  profileDepartment.textContent =
    'Department: ' +
    profile.department;

  profileUniversity.textContent =
    'University: ' +
    profile.university;

  profileBio.textContent =
    'Bio: ' +
    profile.bio;

  profileEmail.textContent =
    'Email: ' +
    profile.email;


  // ------------------------------------------------------------
  // Load user's posts
  // ------------------------------------------------------------

  loadMyPosts(profile.userName);

}

// ================================================================
// Load posts by user name
// ================================================================

async function loadMyPosts(userName) {

  const result =
    await window.campusAPI.getPosts();


  myPostsContainer.innerHTML = '';


  if (!result.success) {

    myPostsContainer.textContent =
      'Failed to load posts.';

    return;

  }


  // ------------------------------------------------------------
  // Filter posts by user name
  // ------------------------------------------------------------

  const myPosts =
    result.posts.filter(
      (post) => post.userName === userName
    );


  if (myPosts.length === 0) {

    myPostsContainer.textContent =
      'No posts yet.';

    return;

  }


  // ------------------------------------------------------------
  // Display posts
  // ------------------------------------------------------------

  myPosts.forEach((post) => {

    createPostCard(post);

  });

}

// ================================================================
// Create profile post card
// ================================================================

function createPostCard(post) {

  const card =
    document.createElement('div');

  card.className =
    'post-card';


  // ------------------------------------------------------------
  // User
  // ------------------------------------------------------------

  const userSection =
    document.createElement('div');

  userSection.className =
    'post-user';


  const image =
    document.createElement('img');

  image.src =
    post.userProfile;

  image.className =
    'profile-image';


  const userInfo =
    document.createElement('div');


  const name =
    document.createElement('h3');

  name.textContent =
    post.userName;


  const date =
    document.createElement('p');

  date.textContent =
    new Date(
      post.createdAt
    ).toLocaleString();


  userInfo.appendChild(name);

  userInfo.appendChild(date);


  userSection.appendChild(image);

  userSection.appendChild(userInfo);


  // ------------------------------------------------------------
  // Post type
  // ------------------------------------------------------------

  const type =
    document.createElement('span');

  type.className =
    'post-type';

  type.textContent =
    post.postType;


  // ------------------------------------------------------------
  // Content
  // ------------------------------------------------------------

  const content =
    document.createElement('p');

  content.className =
    'post-content';

  content.textContent =
    post.content;


  // ------------------------------------------------------------
  // Image
  // ------------------------------------------------------------

  card.appendChild(userSection);

  card.appendChild(type);

  card.appendChild(content);


  if (post.imageUrl) {

    const postImage =
      document.createElement('img');

    postImage.src =
      post.imageUrl;

    postImage.className =
      'post-image';

    card.appendChild(postImage);

  }


  myPostsContainer.appendChild(card);

}