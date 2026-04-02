const headers = new Headers({
  "User-Agent": "Open-Library (oger.gaedic@gmail.com)",
});

const options = {
  method: "GET",
  headers: headers,
};

export async function requestAPI(search, page) {
  try {
    const response = await fetch(
      `/openlib/search.json?q=${search}&page=${page}&limit=10`,
      options,
    );
    const data = await response.json(); // ouvre l'enveloppe
    console.log(data);
    return data;
  } catch (err) {
    console.error(err);
  }
}

//openlib/search.json?q=${search}&pages=${page}&limit=10;
