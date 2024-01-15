// 创建一个数组用来存放用户名信息,当验证通过后便存储进数组中；
const userId = [];
// 创建一个数组用来存放邮箱信息,当验证通过后便存储进数组中；
const eMail = [];
// 密码数组
const key = [];
// 用户名验证
$("#username").on("input", function () {
    let idContent = $("#username").val();
    let wrong = $("#id-wrong");
    let right = $("#id-right");
// 正则表达式，匹配数字或英文。
    const regex = /\w+/g;
    if (regex.test(idContent) && idContent.length >= 3 && idContent.length <= 15) {
        wrong.css("display", "none");
        right.css("display", "flex");
    } else if (idContent.length === 0) {
        wrong.css("display", "none");
        right.css("display", "none");
    } else {
        wrong.css("display", "flex");
        right.css("display", "none");
    }
})
//昵称验证
$("#name").on("input", function () {
    let nameContent = $("#name").val();
    let wrong = $("#name-wrong");
    let right = $("#name-right");
//     正则表达式，匹配中文或英文或数字，并且规定了字符长度
    const regex = /^[\u4e00-\u9fa5a-zA-Z0-9]{3,20}$/;
    if (regex.test(nameContent)) {
        wrong.css("display", "none");
        right.css("display", "flex");
    } else if (nameContent.length === 0) {
        wrong.css("display", "none");
        right.css("display", "none");
    } else {
        wrong.css("display", "flex");
        right.css("display", "none");
    }
})
//邮箱验证
$("#mail").on("input", function () {
    let mailContent = $("#mail").val();
    let wrong = $("#mail-wrong");
    let right = $("#mail-right");
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   //匹配常见邮箱格式
    if (regex.test(mailContent)) {
        wrong.css("display", "none");
        right.css("display", "flex");
    } else if (mailContent.length === 0) {
        wrong.css("display", "none");
        right.css("display", "none");
    } else {
        wrong.css("display", "flex");
        right.css("display", "none");
    }
})
//密码验证
$("#password").on("input", function () {
    let passwordContent = $("#password").val();
    let wrong = $("#password-wrong");
    let right = $("#password-right");
//     正则表达式匹配
    const regex = /^[a-zA-Z0-9]{6,20}$/;
    if (regex.test(passwordContent)) {
        wrong.css("display", "none");
        right.css("display", "flex");
    } else if (passwordContent.length === 0) {
        wrong.css("display", "none");
        right.css("display", "none");
    } else {
        wrong.css("display", "flex");
        right.css("display", "none");
    }
})

// 注册按钮
$("#regist").on("click", function () {
    let id = /\w+/g.test($("#username").val()) && $("#username").val().length >= 3 && $("#username").val().length <= 15;
    let name = /^[\u4e00-\u9fa5a-zA-Z0-9]{3,20}$/.test($("#name").val());
    let mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#mail").val());
    let password = /^[a-zA-Z0-9]{6,20}$/.test($("#password").val());

    if (id && name && mail && password) {
        let idExists = false;
        let mailExists = false;

        // 获取本地存储中已有的用户信息
        const storedUsersId = JSON.parse(localStorage.getItem('userId')) || [];
        const storedEmails = JSON.parse(localStorage.getItem('eMail')) || [];
        const storedKeys = JSON.parse(localStorage.getItem('key')) || [];

        // 检查用户名和邮箱是否存在
        for (let i = 0; i < storedUsersId.length; i++) {
            if ($("#username").val() === storedUsersId[i]) {
                alert("用户名已经存在！请重试或者尝试登录！");
                idExists = true;
                break;
            }
        }
        for (let i = 0; i < storedEmails.length; i++) {
            if ($("#mail").val() === storedEmails[i]) {
                alert("此邮箱已经存在！请重试或者尝试登录！");
                mailExists = true;
                break;
            }
        }

        if (!idExists && !mailExists) {
            // 将新用户的信息追加到已有信息中
            storedUsersId.push($("#username").val());
            storedEmails.push($("#mail").val());
            storedKeys.push($("#password").val());

            // 将新的完整用户信息重新存入浏览器中
            localStorage.setItem('userId', JSON.stringify(storedUsersId));
            localStorage.setItem('eMail', JSON.stringify(storedEmails));
            localStorage.setItem('key', JSON.stringify(storedKeys));

            console.log(storedUsersId);
            console.log(storedEmails);
            console.log(storedKeys);

            alert("注册成功！");
            window.location.href = "login.html"
        }
    }
})