const storedUsersId = JSON.parse(localStorage.getItem('userId')) || [];
const storedKeys = JSON.parse(localStorage.getItem('key')) || [];
console.log(storedUsersId)
console.log(storedKeys)

$("#login").on("click", function () {
    let account = $("#account").val();
    let password = $("#login-password").val();
    let checkAccount = false;
    let checkPass = false;

    for (let i = 0; i < storedUsersId.length; i++) {
        if (account === storedUsersId[i] && password === storedKeys[i]) {
            checkAccount = true;
            checkPass = true;
            break;
        }
    }

    if (checkAccount && checkPass) {
        // 使用localStorage保存登录状态
        let LoggedIn = true;
        const isLoggedIn = localStorage.setItem('LoggedIn',LoggedIn);
        window.location.href = "index.html";
        console.log("111")
    } else {
        alert("账号或密码有误，请重新输入！");
        $("#account").val("");
        $("#login-password").val("");
    }
});