//获取左右按钮和图片列表
let oLeft = document.getElementById('bt-left')
let oRight = document.querySelector(".bt-right");
let oImgList = document.querySelector(".img-list");



//图片索引，代表当前是第几张图片
let index = 0;
oRight.addEventListener("click", () => {
    index++;
    oImgList.style.left = index * -1244 + "px";
    //这里加过渡是因为切换到最后一张时，过渡会被去掉，需要重新加上
    oImgList.style.transition = "0.3s ease";

    if (index == 16) {
        setTimeout(() => {
            index = 0;
            oImgList.style.left = 0;
            //取消过渡，500ms后切换第一张
            oImgList.style.transition = "none";
        }, 300)
    }
});

//左按钮
oLeft.addEventListener("click", () => {
    index--;
    if (index === -1){
        oImgList.style.left = 16 * -1244 + "px";
        oImgList.style.transition = "none";
        setTimeout(()=>{
            index = 15;
            oImgList.style.left = index * -1244 + "px";
            oImgList.style.transition = "0.3s ease";
        },0)
    }else{
        oImgList.style.left = index * -1244 + "px";
    }

});
