const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const calculatebtn = document.getElementById("calc");
const result = document.getElementById("bmi-result");
const clearbtn = document.getElementById("clear");
const bmiCategory = document.getElementById("bmi-category");


calculatebtn.addEventListener("click", function () {
    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);
    const heightInmeter = height / 100;

    let bmi = weight / heightInmeter ** 2;
    result.textContent = bmi.toFixed(3);

    if (bmi < 18.5) {
        bmiCategory.innerText = "you are underweight";
    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
        bmiCategory.innerText = "you are healthy";
    }
    else if (bmi >= 25 && bmi <= 29.9) {
        bmiCategory.innerText = "you are overweight";
    }
    else {
        bmiCategory.innerText = "you are obese"
    }

    if (isNaN(weight) || isNaN(height)) {
    alert("Please enter valid numbers");
    return;
}

    if(!weight||!height){
    alert("please fill all the fields")
    return;

}
if(weight<=0){
    alert("weight must be positive")
    return;

}
if(height<=0){
    alert("height must be positive")
    return;

}


});

clearbtn.addEventListener("click", function () {
    weightInput.value = "";
    heightInput.value = "";
    result.textContent = "";
    bmiCategory.textContent = "";

});






