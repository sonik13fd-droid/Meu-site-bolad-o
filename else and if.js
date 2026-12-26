/*
if - (SE)
else - (SE NÃO)
else if -
*/
const temperature = 36

if(temperature === 36) {
    console.log("tÔ normalllllllllll")
}
else if (temperature <= 35){
 console.log("sua temperatura está caindo")
}
else if(temperature > 36 && temperature < 37) {
    console.log("você está com febre")
}
else if (temperature > 37 && temperature <= 40){
    console.log("você está COM MUITA FEBRE")
}