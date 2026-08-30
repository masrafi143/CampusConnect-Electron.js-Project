// =====================================================================
// main.js - THE MAIN PROCESS
// =====================================================================

const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");
const randomProfileNumber = require("./random_number");

const POSTS_FILE_PATH = path.join(__dirname, "posts.json");
const SCHOLARSHIP_FILE_PATH = path.join(__dirname, "scholarship.json");
const JOBS_FILE_PATH = path.join(__dirname, "jobs.json");
const PROFILE_FILE_PATH = path.join(__dirname, "profile.json");

const USERS = [
  {
    userId: 1,
    userName: "Mohammad Masrafi",
    userProfile: "https://media.licdn.com/dms/image/v2/D5603AQEOo2GklJV3Qw/profile-displayphoto-crop_800_800/B56Z0M3yN2JkAI-/0/1774037446088?e=1788393600&v=beta&t=b6W04D_HKX_Mq3u2H-GoctA5qdrk6-Biusc_ZudF2EM",
  },
  {
    userId: 2,
    userName: "Shahriar Islam Khan",
    userProfile: "https://scontent.fdac177-2.fna.fbcdn.net/v/t39.30808-6/776253032_1801946510962688_3288661423033939745_n.jpg?stp=dst-jpg_tt6&cstp=mx1530x2040&ctp=s1530x2040&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHHkBhEaohGO3OkENfq4Zgnqglf8x1FGm2qCV_zHUUabaFRZVd68Vxmj-hXsTj75SBrORJ3pJDYIV2268Q2VP0Q&_nc_ohc=hRJ5Kew083wQ7kNvwF_vIri&_nc_oc=AdrMpBNAsBEvsia_KzueVVxjm7ZyGQgDpVwwd3pLHPuRyiBu3GFa_Sj6Cjkn-uz0cpA&_nc_zt=23&_nc_ht=scontent.fdac177-2.fna&_nc_gid=M6U_22RiQCztAFRSfX65ZQ&_nc_ss=7b2a8&oh=00_AQEJjiQYN6JG6e_UmoDe4b53Fs5Jd_QxS8HwifiUnXXXtw&oe=6A87B922",
  },
  {
    userId: 3,
    userName: "Momenur Islam Akash",
    userProfile: "https://scontent.fdac177-1.fna.fbcdn.net/v/t39.30808-6/772916164_2110119062920769_704560555548506598_n.jpg?stp=dst-jpg_tt6&cstp=mx1026x1027&ctp=s1026x1027&_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFa4bYaeqyGUi_tmwxzXO9IKe4loRhpb4wp7iWhGGlvjCTU_cDad7lqoQB18fHuqX-vvjBnqIC6B2SAwbhJqxia&_nc_ohc=Ry8SXKjXaR0Q7kNvwEbTDgB&_nc_oc=AdpohkQC9qn56r395qHKI40ieSNjFYdmR6HEjcFKbs2Ntf8DNDk-KaGedOQZvdyFOyM&_nc_zt=23&_nc_ht=scontent.fdac177-1.fna&_nc_gid=iq8RRi9G7rZGhBLXUdhHCA&_nc_ss=7b2a8&oh=00_AQHdDkWiIeG4gczit_4mkKzbZ4-OB6qMzFgsPeSwZyEQOg&oe=6A87AA5D",
  },
];

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    icon: path.join(__dirname, "CampusConnectIcon.jpeg"),

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// =====================================================================
// Helper functions
// =====================================================================

// Read posts from posts.json
function readAllPosts() {
  if (!fs.existsSync(POSTS_FILE_PATH)) {
    return [];
  }

  const raw = fs.readFileSync(POSTS_FILE_PATH, "utf-8");

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// Write posts to posts.json
function writeAllPosts(posts) {
  fs.writeFileSync(POSTS_FILE_PATH, JSON.stringify(posts, null, 2), "utf-8");
}

// Read a JSON file
function readJsonFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const raw = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// =====================================================================
// IPC HANDLERS
// =====================================================================

// ---------------------------------------------------------------
// 1. Get all posts
// ---------------------------------------------------------------

ipcMain.handle("get-posts", async () => {
  const posts = readAllPosts();

  // Newest posts first
  posts.sort((a, b) => b.createdAt - a.createdAt);

  return {
    success: true,
    posts,
  };
});

// ---------------------------------------------------------------
// 2. Create a new post
// ---------------------------------------------------------------

ipcMain.handle("create-post", async (event, postData) => {
  try {
    const posts = readAllPosts();

    // Randomly select one user
    const randomIndex = Math.floor(Math.random() * USERS.length);

    const randomUser = USERS[randomIndex];

    const newPost = {
      id: Date.now().toString(),

      userId: randomUser.userId,

      userName: randomUser.userName,

      userProfile: randomUser.userProfile,

      content: postData.content,

      imageUrl: postData.imageUrl,

      postType: postData.postType,

      createdAt: Date.now(),

      reactions: 0,

      comments: [],
    };

    posts.push(newPost);

    writeAllPosts(posts);

    return {
      success: true,
      post: newPost,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// ---------------------------------------------------------------
// Update an existing post
// ---------------------------------------------------------------

ipcMain.handle("update-post", async (event, postData) => {
  try {
    const posts = readAllPosts();

    const index = posts.findIndex((post) => post.id === postData.id);

    if (index === -1) {
      return {
        success: false,
        error: "Post not found",
      };
    }

    posts[index].content = postData.content;
    posts[index].imageUrl = postData.imageUrl;
    posts[index].postType = postData.postType;

    writeAllPosts(posts);

    return {
      success: true,
      post: posts[index],
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// ---------------------------------------------------------------
// Delete a post
// ---------------------------------------------------------------

ipcMain.handle("delete-post", async (event, postId) => {
  try {
    const posts = readAllPosts();

    const remainingPosts = posts.filter((post) => post.id !== postId);

    writeAllPosts(remainingPosts);

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// ---------------------------------------------------------------
// 3. Add a comment to a post
// ---------------------------------------------------------------

ipcMain.handle("add-comment", async (event, commentData) => {
  try {
    const posts = readAllPosts();

    const index = posts.findIndex((post) => post.id === commentData.postId);

    if (index === -1) {
      return {
        success: false,
        error: "Post not found",
      };
    }

    const newComment = {
      id: Date.now().toString(),

      userName: "Mohammad Masrafi",

      comment: commentData.comment,

      createdAt: Date.now(),
    };

    posts[index].comments.push(newComment);

    writeAllPosts(posts);

    return {
      success: true,
      comment: newComment,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// ---------------------------------------------------------------
// 4. React to a post
// ---------------------------------------------------------------

ipcMain.handle("react-post", async (event, postId) => {
  try {
    const posts = readAllPosts();

    const index = posts.findIndex((post) => post.id === postId);

    if (index === -1) {
      return {
        success: false,
        error: "Post not found",
      };
    }

    posts[index].reactions += 1;

    writeAllPosts(posts);

    return {
      success: true,
      reactions: posts[index].reactions,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
});

// ---------------------------------------------------------------
// Get profile by user ID
// ---------------------------------------------------------------


ipcMain.handle('get-profile', async (event, userId) => {

  const profiles =
    readJsonFile(PROFILE_FILE_PATH);


  const profile =
    profiles.find(
      (item) => item.id === Number(userId)
    );


  if (!profile) {

    return {
      success: false,
      error: 'Profile not found'
    };

  }


  return {
    success: true,
    profile: profile
  };

});

// ---------------------------------------------------------------
// 5. Get scholarships
// ---------------------------------------------------------------

ipcMain.handle("get-scholarships", async () => {
  const scholarships = readJsonFile(SCHOLARSHIP_FILE_PATH);

  return {
    success: true,
    scholarships,
  };
});

// ---------------------------------------------------------------
// 6. Get jobs and internships
// ---------------------------------------------------------------

ipcMain.handle("get-jobs", async () => {
  const jobs = readJsonFile(JOBS_FILE_PATH);

  return {
    success: true,
    jobs,
  };
});
