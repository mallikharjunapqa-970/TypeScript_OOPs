
class CarCompany {
    carColor : string = "Brown "; // instance variable
    static carNumber : string = "IN25F0145";  //static variable
       
    carModel(){
        let carModel : string = "Brezza"; //local variable
        console.log("color of the car:"+ this.carColor); // accessing instance variable with this keyword
        console.log("car Model is "+ carModel); // accessing local variable
    
    }

    static carSpe(){ // static method
        let carType : string = "Petrol Engine";
        console.log("The Car Type is "+ carType);
        console.log("Car Number is "+this.carNumber);

    }


}

let k = new CarCompany();
k.carModel();
console.log("color of the car is "+k.carColor); // accessing the variable with object reference.
console.log(CarCompany.carNumber);
CarCompany.carSpe();