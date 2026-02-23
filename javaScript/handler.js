document
  .getElementById("btn-update-title")
  .addEventListener("click", function () {
    //   console.log("btn click");
    const pageTitleElement = document.getElementById("page-title");
    console.log(pageTitleElement);
    pageTitleElement.innerText = "ki vai kaj hoiche";
  });

// ----------------------------------------------

document.getElementById("btn-login").addEventListener("click", function () {
  //   console.log("btn click");
  const paratitle = document.getElementById("paraghraph");
  console.log(paratitle);
  paratitle.innerText = "tui kemon asos?";
});
