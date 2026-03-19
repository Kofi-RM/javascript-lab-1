let formatFullName = (firstName, lastName) => {
    if (firstName == "" || lastName =="") {
        return "Invalid name input";
    }

   let firstLetter = firstName[0];
   firstLetter = firstLetter.toUpperCase();

  let firstLatter = firstName.slice(1);
  let firstNameUpper = firstLetter + firstLatter;

  let lastLetter = lastName[0];
   lastLetter = lastLetter.toUpperCase();

  let lastLatter = lastName.slice(1);
  let lastNameUpper = lastLetter + lastLatter;
  
return `${lastNameUpper}, ${firstNameUpper}`

}

console.log(formatFullName("kim", "kong"))

let calculateTotalCost = (price, quantity, taxRate, discount = 0) => {
    if (typeof price != "number" || typeof quantity != "number" || typeof taxRate != "number") {
        return "Invalid input";
    }
    return totalCost = ((price * quantity) - discount) * (1 + taxRate);
}

console.log(calculateTotalCost(1.50,3, .1, 1.5))

let checkEligibility = (age, isEmployed) => {
    if (age <= 18) {
        return "You are not eligible";
    }
    else if (isEmployed) {
        return "You are eligible";
    } else {
        return "You may be eligible"
    }
}

console.log(checkEligibility(17,true))