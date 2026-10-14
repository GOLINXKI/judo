
let botao_enviar = document.getElementById("botao_enviar");

botao_enviar.addEventListener("click", function(){
    let email_texto = document.getElementById("email");
    let senha_texto = document.getElementById("senha");
    let senha_texto2 = document.getElementById("senha2");

    if(senha_texto.value == senha_texto2.value){
        alert(email_texto.value);
        alert(senha_texto.value);

    }

    else{
        alert("As senhas estão diferentes");
    }

});

