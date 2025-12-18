class odinTest {
  constructor(parameters) {}
  capitalize(string) {
    let letter = string.slice(0, 1).toUpperCase();
    let slicedWord = string.slice(1, string.length);

    return `${letter}${slicedWord}`;
  }
  reverseString(string) {
    let newWord = "";
    for (let i = 0; i < string.length; i++) {
      newWord =
        newWord + string.slice(string.length - (i + 1), string.length - i);
    }
    return newWord;
  }
  calculator = {
    add(a, b) {
      return a + b;
    },
    subtract(a, b) {
      return a - b;
    },
    multiply(a, b) {
      return a * b;
    },
    divide(a, b) {
      return a / b;
    },
  };
  caesarCipher(string, factor) {
    let alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
    let newWord = "";
    for (let i = 0; i < string.length; i++) {
      let character = string[i];
      let index = alphabet.findIndex((x) => x == character.toLowerCase());
      if (index == -1) {
        newWord = newWord + character;
      } else {
        index = index + factor;
        if (index >= 26) {
          index = index - 26;
        }
        let letter = alphabet[index];
        if (character >= "A" && character <= "Z") {
          //check if unicode is beteen or uppercase
          letter = letter.toUpperCase();
        } else {
          letter = letter.toLowerCase();
        }

        newWord = newWord + letter;
      }
    }
    return newWord;
  }
  analyzeArray(array) {
    return {
      average:
        array.reduce(
          (accumulator, currentValue) => accumulator + currentValue,
          0
        ) / array.length,
      min: Math.min(...array),
      max: Math.max(...array),
      length: array.length,
    };
  }
}

export { odinTest };
