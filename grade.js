// grade.js - takes a score from 0 to 100 and prints the grade,
// whether the student passed, and a short message
// Run: node grade.js 87   (without a number the score is 87)

const score = process.argv[2] === undefined ? 87 : Number(process.argv[2]);
let grade;

// if / else if / else - narrowest condition first (highest grade)
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else if (score >= 41) {
  grade = "FX";
} else {
  grade = "F";
}

// ternary - pass mark is 51
const result = score >= 51 ? "passed" : "not passed";

// switch - short message for each grade
let message;
switch (grade) {
  case "A":
    message = "Excellent!";
    break;
  case "B":
    message = "Very good!";
    break;
  case "C":
    message = "Good.";
    break;
  case "D":
    message = "Satisfactory.";
    break;
  case "E":
    message = "Sufficient - just passed.";
    break;
  case "FX":
    message = "Almost there - you can retake.";
    break;
  default:
    message = "Failed - study more and try again.";
    break;
}

console.log(`Score: ${score}, grade: ${grade}, ${result}. ${message}`);
