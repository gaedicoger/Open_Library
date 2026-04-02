// -----------------------------------------------------------
// -------------------------DISPLAY HTML----------------------
// -----------------------------------------------------------
document.querySelector("#app").innerHTML = `
    <h1>Fetch / Async Demo</h1>
    <h2>Open Library</h2>
    <section>
        <input type="text" name="searchzone" id="searchzone">
        <button id="search">rechercher</button>
    </section>
    <div id="info"></div>
    <section id="alldata">
    </section>
    <nav>
        <button id="pastpage">Page précédente</button>
        <button id="nextpage">Page suivante</button>
    </nav>
`;

export let displayDataSearch = (docs) => {
  const cards = document.getElementById("alldata");

  const books = docs
    .map(
      (book) =>
        `<div class="card"><h3>${book.title}</h3>
      <p id="img-couv"></p>
      <p id="author-name">${book.author_name}</p>
      <p id="publish-year">${book.first_publish_year}</p>
      </div>`,
    )
    .join("");
  console.log(books);
  cards.innerHTML = books;
};
