// TODO: Create a function that validates user input
function validateUserInput(input) {
    try {
        if (!input || input.trim() === "") {
            throw new Error("Input cannot be empty");

        }
        if (typeof input !== "string") {
            throw new Error("Input must be a string");
        }
       
        return "Valid : " + input;
      } catch (error) {
        return "Error: " + error.message;
      }
}
console.log(validateUserInput("Mahlebo"));
console.log(validateUserInput(" "));

// TODO: Create a function that demonstrates multiple error types
function showErrors(type) {
    try {
        if (type === "reference") {
            console.log(noSuchVariable);
          } else if (type === "type") {
            let num = 5;
            num.toUpperCase();
          }
          else if (type === "custom") {
            throw new Error("My custom error");
          }
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
   
}
showErrors("reference");
showErrors("type");
showErrors("custom");

// TODO: Create a collection of helper functions for string manipulation
function capitalize(str) {
    return str[0].toUpperCase() +
    str.slice(1);
}
function reverse(str) {
    return str.split("").reverse().join("");
}
function countWords(str) {
    return str.split(" ").length;
}
console.log(capitalize("Mahlebo"));
console.log(reverse("hello"));
console.log(countWords("I love Javascript"));

// TODO: Create helper functions for array operations
function sumArray(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}
function findMax(arr) {
    return Math.max(...arr);
}
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log(sumArray([1, 2, 3, 4]));
console.log(findMax([4, 9, 2]));
console.log(removeDuplicates([1, 1, 2, 3]));

