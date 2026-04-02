// -----------------------------------------------------------
// -------------------------IMPORT----------------------------
// -----------------------------------------------------------
import "./style.css";
import { requestAPI } from "./request-api";
import { displayDataSearch } from "./display-app";

// -----------------------------------------------------------
// -------------------------CURRENT DATA----------------------
// -----------------------------------------------------------
let page = 1; //Varialbe sur laquelle itirer pour l'affichage des pages
let currentSearch = ""; //sauvegarde la recherche courante

// -----------------------------------------------------------
// -------------------------LISTENER--------------------------
// -----------------------------------------------------------
const buttonSearch = document.getElementById("search"); //récupérer le bouton
buttonSearch.addEventListener("click", async () => {
  //Ecouter son click
  let search = document.getElementById("searchzone").value; //stocker la valeur de l'input dans search
  currentSearch = search; //sauvegarder la recherche dans une variable currentSearch
  page = 1; //Initialiser à la page 1 à chaque nouvelle recherche
  await giveSearchBook(currentSearch, page); //Appeler la fonction principale
});

const buttonPastPage = document.getElementById("pastpage");
buttonPastPage.addEventListener("click", async () => {
  if (page > 1) {
    page = page - 1;
    await giveSearchBook(currentSearch, page);
  }
});

const buttonNextPage = document.getElementById("nextpage");
buttonNextPage.addEventListener("click", async () => {
  page = page + 1;
  await giveSearchBook(currentSearch, page);
});

/**
 * DOC : https://openlibrary.org/developers/api
 * doc search : https://openlibrary.org/dev/docs/api/search
 * @param {string} search
 * @param {number} page
 * @returns
 */
export let giveSearchBook = async (search, page) => {
  const data = await requestAPI(search, page); //Aller chercher les infos grâce à la requête API et aux paramètres voulus
  displayDataSearch(data.docs); // Afficher la recherche
};
