## A brief description of your project.
Personal blog web application built with vanilla HTML, CSS, and JavaScript. Users can create, read, update, and delete blog posts in real time, with full client-side form validation and automatic data persistence using the browser's localStorage.

## Instructions on how to run the application
To run the project user have to open the index.html file in the browser. 


## A reflection on your development process, challenges faced, and how you overcame them.
I built the application in three focused stages—HTML Structure, CSS styling, and JavaScript functionality:
I started by structuring the semantic form and post container in index.html, then styled the layout in styles.css. Reserving vertical space (min-height) for the error <span> elements prevented the form from shifting downward when validation messages appeared.
I separated script.js into functions (generateId, loadPostsFromStorage, savePostsToStorage, validateForm, and renderPosts) to keep state updates predictable and easy to maintain.
Using the same form to create new posts and edit existing ones was challenging part.but was able to implement it. separating the features into functions made the process smoother.


## Any known issues or features not implemented.
there is no known issue present in the application, but there are few features that can be added further
- A search bar or category filter to find specific posts.
- Button to exit edit mode can be added in further enhancements.
