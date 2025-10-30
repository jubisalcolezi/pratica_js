//Criem uma função responsável por avisar se a pessoa já pode votar. Para isto, utilizem uma condiciona que verifica se a pessoa já possui idade igual ou maior que 16. Lembrem-se de declarar uma variável para idade e de usar algum valor como parâmetro na chamada da função.


function idade(){
var idade = 23;
if(idade>=16){
    console.log("Voce pode votar");
}
else if(idade<16){
    console.log("Voce ainda nao pode votar");
}
}
idade();