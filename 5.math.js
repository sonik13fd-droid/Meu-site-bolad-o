/* Operadores ternários 
    ele é uma laternative ao IF e ELSE
    ? = IF
    := ELSE
    && = IF sem ELSE
    
    SE QUISER DEIXAR SÓ O IF USE ISSSO: &&
    */

// PARA FAZER ISSO ABAIXO COM OS OPERADORES TERNÁRIOS USE
/*const salary = 5000
if(salary < 3000) {
    console.log("O colaborador é junior")
} else {
    console.log("Ele é senior")
}*/
//USE ASSIM:
const salary = 5000

 salary < 3000 ? console.log("Ele é junior") : console.log("Ele é senior")
/* PARA USAR O ELSE IF COM OS TERNÁRIOS USE ASSIM: */
 salary < 3000 ? console.log("Ele é junior") : salary >= 3000 && salary < 10000 ? console.log("Ele é senior") : console.log("Ele é diretor")
