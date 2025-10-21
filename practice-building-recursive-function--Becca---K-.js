function reverseString(string){ //defining the function
    if (string.length === 1){ //Base case - if the length of the sting is 1
    return string;
    } 
    return string[string.length - 1] + reverseString(string.slice(0, string.length - 1));
}
console.log(reverseString("hello"));
console.log(reverseString("Becca"));
console.log(reverseString("p"));
console.log(reverseString("poop"));
console.log(reverseString("Am I doing it??"));
console.log(reverseString("I FREAKING DID IT!"));