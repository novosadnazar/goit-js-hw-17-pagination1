export const getApiPixbay = (page) => {
  return fetch(
    `https://pixabay.com/api/?key=53251288-0c39733b1864ffef8bb63504c&per_page=4&page=${page}`
  ).then((res) => res.json());
}//api
