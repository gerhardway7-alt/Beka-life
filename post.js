
async function loadPosts() {
  const owner = "gerhardway7-alt";
  const repo = "bike-life-madagascar";

  const container = document.getElementById("posts");

  try {
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/content/posts`
    );

    if (!response.ok) {
      throw new Error("Tsy afaka mamaky publication");
    }

    const files = await response.json();

    const posts = await Promise.all(
      files
        .filter(file => file.name.endsWith(".json"))
        .map(async file => {
          const result = await fetch(file.download_url);
          return result.json();
        })
    );

    container.innerHTML = "";

    posts.reverse().forEach(post => {
      const article = document.createElement("article");
      const title = document.createElement("h3");
      const content = document.createElement("p");

      title.textContent = post.title;
      content.textContent = post.content;

      article.append(title, content);
      container.appendChild(article);
    });

  } catch (error) {
    container.textContent = error.message;
  }
}

document.addEventListener("DOMContentLoaded", loadPosts);
