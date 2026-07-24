async function fetchPosts() {
      const postsContainer = document.getElementById("posts");

      try {
    
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!response.ok) {
          throw new Error("Failed to fetch posts.");
        }

        const posts = await response.json();

        posts.forEach(post => {
          const postElement = document.createElement("div");

          postElement.className ="bg-white p-4";

          postElement.textContent = post.title;

          postsContainer.appendChild(postElement);
        });

      } catch (error) {
        console.error(error);

        postsContainer.innerHTML = `
          <div class="bg-red-400">
            Error: ${error.message}
          </div>
        `;
      }
    }


    fetchPosts();