import { odinTest } from "./odinTest";
const tests = new odinTest();

test("captilize", () => {
  expect(tests.capitalize("cyril")).toBe("Cyril");
  expect(tests.capitalize("cyriL")).toBe("CyriL");
  expect(tests.capitalize("sad")).toBe("Sad");
});

test("reverse string", () => {
  expect(tests.reverseString("cyril")).toBe("liryc");
  expect(tests.reverseString("racecar")).toBe("racecar");
  expect(tests.reverseString("sad")).toBe("das");
});

test("calculator", () => {
  expect(tests.calculator.add(2, 2)).toBe(4);
  expect(tests.calculator.subtract(10, 10)).toBe(0);
  expect(tests.calculator.multiply(2, 2)).toBe(4);
  expect(tests.calculator.divide(2, 2)).toBe(1);
});

test("caesar cipher", () => {
  expect(tests.caesarCipher("hello", 3)).toBe("khoor");
  expect(tests.caesarCipher("xyz", 3)).toBe("abc");
  expect(tests.caesarCipher("heLLo", 3)).toBe("khOOr");
  expect(tests.caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyze function", () => {
  expect(tests.analyzeArray([1, 8, 3, 4, 2, 6])).toStrictEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
