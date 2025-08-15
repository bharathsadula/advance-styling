const jokeBox = document.getElementById("joke-box");

async function fetchJoke() {
  jokeBox.textContent = "Loading...";
  const res = await fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" }
  });
  const data = await res.json();
  jokeBox.textContent = data.joke;
}

fetchJoke();
