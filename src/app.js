import { getApiPixbay } from "./api/getApiPixbay";

const btnEl = document.querySelector(".app-btn");
const listEl = document.querySelector(".app-list");
let page = 1;



loadingImage(page);

btnEl.addEventListener("click", () => {
  page += 1;
  loadingImage(page);
});

function loadingImage(page) {
  getApiPixbay(page).then((res) => {
    const imgLink = res.hits.map((img) => img.webformatURL || img.userImageURL);
    renderImages(imgLink);
  });
}

const renderImages = (imageLinks) => {
  const items = imageLinks
    .map((link) => {
      return `<li class="app-item">
    <img src="${link}" alt="images" class="app-image">
</li>`;
    })
    .join("");

  listEl.insertAdjacentHTML("beforeend", items);
};
