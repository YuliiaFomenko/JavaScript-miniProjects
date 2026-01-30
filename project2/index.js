const input = document.getElementById("inputText");

function reverseString(str) {
  const reversed = str.split("").reverse().join("");
  return reversed;
}

function checkPalindrome() {
  const value = input.value;
  const reversedValue = reverseString(value);
  if (value === reversedValue) {
    alert("The input is a palindrome!");
  } else {
    alert("The input is NOT a palindrome.");
  }

  input.value = "";
}
