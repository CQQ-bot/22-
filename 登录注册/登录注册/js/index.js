// 检查用户登录状态
function checkLoginStatus() {
    const isLoggedIn = JSON.parse(localStorage.getItem('LoggedIn')); // 获取登录状态
    console.log(isLoggedIn)
    if (!isLoggedIn) {
        window.location.href = 'login.html'; // 跳转到登录页面
    }
}
//注销按钮
let button = document.getElementById("out");
button.addEventListener("click",function (){
    localStorage.setItem('LoggedIn', JSON.stringify(false)); // 将登录状态设置为非登录态
    window.location.href = 'login.html'; // 跳转到登录页面
})
// 检查登录状态
checkLoginStatus()
