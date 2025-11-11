// Fetch latest news
fetch("https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=63e5b0f8f4fc3f1e3c5020622ce54176")
  .then(response => response.json())
  .then(data => {
    let output = "";
    
    data.articles.forEach(article => {
      output += `
        <h3>${article.title}</h3>
        <p>${article.description}</p>
        <a href="${article.url}" target="_blank">Read more</a>
        <hr>
      `;
    });

    document.getElementById("news").innerHTML = output;
  })
  .catch(error => {
    console.error("Error:", error);
  });
