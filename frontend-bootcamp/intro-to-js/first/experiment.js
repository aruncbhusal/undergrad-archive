let marks = 50;
const passMarks = 40
// THe semicolons are automatically inserted by ASI

const namePerson = `Steve Jobless`;
// We can have double quote, single quote or back quote like the one above

const firstName = "Brian";
const lastName = "Line";
const helloString = "Hi " + firstName + " " + lastName + " welcome to the page.";

const helloOption = `Hello ${firstName} ${lastName} how are you?`;
// Relatively newer addition to JS, only works with back quote, called template string

const isTheSkyBlue = true;
// The default value for any uninitialized variable like let isTrue is undefined

const someNum = -46.5;
// In JS there is a single primitive type for number, no separation between integer and float


let difference = marks - passMarks;
console.log(difference);
console.log(namePerson);
console.log(helloString);
console.log(helloOption);
console.log(isTheSkyBlue);
console.log(someNum + 16.5 * 4);