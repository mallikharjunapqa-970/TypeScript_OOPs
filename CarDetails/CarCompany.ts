
class CarCompany {
    carColor : string = "Brown "; // instance variable
       
    carModel(){
        let carModel : string = "Brezza"; //local variable
        console.log("color of the car:"+ this.carColor); // accessing instance variable with this keyword
        console.log("car Model is "+ carModel); // accessing local variable
    
    }


}

let k = new CarCompany();
k.carModel();
console.log("color of the car is "+k.carColor); // accessing the variable with object reference.