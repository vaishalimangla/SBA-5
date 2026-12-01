// ==========================================
// 1. Global State & Constants
// ==========================================
const STORAGE_KEY = 'personal_blog_posts';
let posts = [];
let editingPostId = null; // Tracks the ID of the post currently being edited

// ==========================================
// 2. DOM Element Selection
// ==========================================
const postForm = document.getElementById('post-form');
const formHeading = document.getElementById('form-heading');
const titleInput = document.getElementById('post-title');
const contentInput = document.getElementById('post-content');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const submitBtn = document.getElementById('submit-btn');
const postsContainer = document.getElementById('posts-container');

// ==========================================
// 3. Utility Functions (localStorage & IDs)
// ==========================================
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

function savePostsToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function loadPostsFromStorage() {
    const storedPosts = localStorage.getItem(STORAGE_KEY);
    if (storedPosts) {
        try {
            posts = JSON.parse(storedPosts);
        } catch (error) {
            console.error('Failed to parse posts from localStorage:', error);
            posts = [];
        }
    }
}

// ==========================================
// 4. Validation Helpers
// ==========================================
function clearErrors() {
    titleError.textContent = '';
    contentError.textContent = '';
    titleInput.classList.remove('input-error');
    contentInput.classList.remove('input-error');
}

function validateForm(title, content) {
    let isValid = true;
    clearErrors();

    if (!title.trim()) {
        titleError.textContent = 'Post title is required.';
        titleInput.classList.add('input-error');
        isValid = false;
    }

    if (!content.trim()) {
        contentError.textContent = 'Post content cannot be empty.';
        contentInput.classList.add('input-error');
        isValid = false;
    }

    return isValid;
}

// ==========================================
// 5. Render Posts Function
// ==========================================
function renderPosts(postsArray) {
    // Clear current display
    postsContainer.innerHTML = '';

    if (postsArray.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.id = 'empty-message';
        emptyMsg.textContent = 'No posts yet. Write your first post above!';
        postsContainer.appendChild(emptyMsg);
        return;
    }

    postsArray.forEach((post) => {
        // Create card wrapper
        const article = document.createElement('article');
        article.className = 'post-card';
        article.dataset.id = post.id;

        // Create title
        const titleEl = document.createElement('h3');
        titleEl.textContent = post.title;

        // Create timestamp
        const metaEl = document.createElement('small');
        metaEl.style.display = 'block';
        metaEl.style.color = '#64748b';
        metaEl.style.marginBottom = '0.75rem';
        metaEl.textContent = post.updatedAt
            ? `Updated: ${post.updatedAt}`
            : `Published: ${post.timestamp}`;

        // Create content (using textContent prevents XSS injection)
        const contentEl = document.createElement('p');
        contentEl.textContent = post.content;

        // Create action buttons container
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'post-actions';

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';
        editBtn.dataset.id = post.id;

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.dataset.id = post.id;

        actionsDiv.append(editBtn, deleteBtn);
        article.append(titleEl, metaEl, contentEl, actionsDiv);
        postsContainer.appendChild(article);
    });
}

// ==========================================
// 6. Form Submission (Create & Update)
// ==========================================
function resetFormState() {
    postForm.reset();
    clearErrors();
    editingPostId = null;
    formHeading.textContent = 'Create a New Post';
    submitBtn.textContent = 'Publish Post';
}

postForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const titleValue = titleInput.value;
    const contentValue = contentInput.value;

    if (!validateForm(titleValue, contentValue)) {
        return;
    }

    if (editingPostId) {
        // Update existing post
        const postIndex = posts.findIndex((p) => p.id === editingPostId);
        if (postIndex !== -1) {
            posts[postIndex].title = titleValue.trim();
            posts[postIndex].content = contentValue.trim();
            posts[postIndex].updatedAt = new Date().toLocaleString();
        }
    } else {
        // Create new post
        const newPost = {
            id: generateId(),
            title: titleValue.trim(),
            content: contentValue.trim(),
            timestamp: new Date().toLocaleString(),
        };
        posts.unshift(newPost); // Add newest post to the top
    }

    savePostsToStorage();
    renderPosts(posts);
    resetFormState();
});

// ==========================================
// 7. Edit & Delete Handlers (Event Delegation)
// ==========================================
postsContainer.addEventListener('click', (event) => {
    const target = event.target;
    const postId = target.dataset.id;

    if (!postId) return;

    // Handle Delete
    if (target.classList.contains('delete-btn')) {
        posts = posts.filter((post) => post.id !== postId);

        // If the user deletes the post currently loaded in the edit form, reset the form
        if (editingPostId === postId) {
            resetFormState();
        }

        savePostsToStorage();
        renderPosts(posts);
    }

    // Handle Edit
    if (target.classList.contains('edit-btn')) {
        const postToEdit = posts.find((post) => post.id === postId);
        if (!postToEdit) return;

        editingPostId = postToEdit.id;
        titleInput.value = postToEdit.title;
        contentInput.value = postToEdit.content;

        clearErrors();
        formHeading.textContent = 'Edit Post';
        submitBtn.textContent = 'Update Post';

        // Scroll smoothly back up to the form
        postForm.scrollIntoView({ behavior: 'smooth' });
        titleInput.focus();
    }
});

// Clear error styling dynamically as the user types
titleInput.addEventListener('input', () => {
    if (titleInput.value.trim()) {
        titleError.textContent = '';
        titleInput.classList.remove('input-error');
    }
});

contentInput.addEventListener('input', () => {
    if (contentInput.value.trim()) {
        contentError.textContent = '';
        contentInput.classList.remove('input-error');
    }
});

// ==========================================
// 8. Initialize App on Load
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    loadPostsFromStorage();
    renderPosts(posts);
});