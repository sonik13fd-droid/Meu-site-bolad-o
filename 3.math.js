/* Operadores Lógicos 
 && -> Pessoal exigente, se um tiver falso tudo tá falso
 EX: true && true = true
     true && false = false
     false && false = false
     
|| -> Tanto Faz, se tiver Tudo falso mas tiver um verdadeiro é verdadeiro     
EX: false || false || false || true = true     

! -> Negação
EX: !true = false
    !false = true
     */


const digitarSenha = false
const digitarToken = false
const numeroDaConta =  true
if (!(digitarSenha && digitarToken && numeroDaConta)){

    console.log("sei lá")
} else{
    console.log("A altentificação FALHOU")
}