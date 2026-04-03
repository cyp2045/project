function checkPwd(){
    let pwdInput = document.getElementById('passwd');
    let pwd = pwdInput.value;

    let minLen = 6
    let maxLen = 10
    let enterPwd = 'admin123'
    if(pwd.length<minLen || pwd.length>maxLen){
        alert(`密码长度必须在${minLen}~${maxLen}之间，当前密码长度为${pwd.length}`);
        pwdInput.value = '';
        return false;
    }
    if(pwd !== enterPwd){
        alert('密码错误')
        pwdInput.value = '';
        return false;
    }
    return true;
    }