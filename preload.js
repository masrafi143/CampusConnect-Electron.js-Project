// =====================================================================
// preload.js - THE BRIDGE
// =====================================================================

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('campusAPI', {

  // Feed
  getPosts: () => ipcRenderer.invoke('get-posts'),

  createPost: (postData) =>
    ipcRenderer.invoke('create-post', postData),

  updatePost: (postData) =>
    ipcRenderer.invoke('update-post', postData),

  deletePost: (postId) =>
    ipcRenderer.invoke('delete-post', postId),

  addComment: (commentData) =>
    ipcRenderer.invoke('add-comment', commentData),

  reactPost: (postId) =>
    ipcRenderer.invoke('react-post', postId),

  getProfile: (userId) =>
    ipcRenderer.invoke('get-profile', userId),

  // Scholarship
  getScholarships: () =>
    ipcRenderer.invoke('get-scholarships'),

  // Jobs & Internship
  getJobs: () =>
    ipcRenderer.invoke('get-jobs')
});