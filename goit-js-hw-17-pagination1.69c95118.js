let e=document.querySelector(".app-btn"),t=document.querySelector(".app-list"),a=1;function p(e){fetch(`https://pixabay.com/api/?key=53251288-0c39733b1864ffef8bb63504c&per_page=4&page=${e}`).then(e=>e.json()).then(e=>{c(e.hits.map(e=>e.webformatURL||e.userImageURL))})}p(1),e.addEventListener("click",()=>{p(a+=1)});let c=e=>{let a=e.map(e=>`<li class="app-item">
    <img src="${e}" alt="images" class="app-image">
</li>`).join("");t.insertAdjacentHTML("beforeend",a)};
//# sourceMappingURL=goit-js-hw-17-pagination1.69c95118.js.map
