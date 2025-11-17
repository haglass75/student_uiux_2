window.addEventListener("load", function () {
  const pics = this.document.querySelectorAll(".pic"); //썸네일 이미지들
  const lightBox = this.document.querySelector("#lightBox");
  const lightBoxImag = this.document.querySelector("#lightBoxImg");
 
  // 모든 썸네일에 이벤트 클릭
  pics.forEach((pic) => {
    // console.log(pic);
    pic.addEventListener("click", () => {
      // console.log("click");
      const bigSrc = pic.dataset.src;
      console.log(bigSrc);
      lightBoxImag.src = bigSrc;
      console.log(lightBoxImag);
      lightBox.style.display = "block";
    });
    lightBox.addEventListener("click", () => {
      lightBox.style.display = "none";
    });
  });
});
