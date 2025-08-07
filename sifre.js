function makePass(){
    const password = document.getElementById("password");
    const karekterSayisi = Number(document.getElementById("karekterSayisi").value);

    let charecters ="abcdefghijklmnopqrstuvwxyz1234567890_.";
    let newPassword = "";
    if (karekterSayisi<7 || karekterSayisi>15){
        alert("Password characters shuld be less then 15 and more then 7");
    }
    else{
        for(let i= 0;i < karekterSayisi ; i++){
        let randomPass = Math.floor(Math.random()*charecters.length);
        newPassword+=charecters[randomPass];
        }
        password.textContent = newPassword;
    }
}