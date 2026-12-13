// Given a string name, e.g. "Bob", return a greeting of the form "Hello Bob!".

// Examples

// helloName('Bob') → Hello Bob!
// helloName('Alice') → Hello Alice!
// helloName('X') → Hello X!

function helloName(name) {
 return `Hello ${name}!`; 
}

// Given two strings, a and b, return the result of putting them together in the order abba, e.g. "Hi" and "Bye" returns "HiByeByeHi".

// Examples

// makeAbba('Hi', 'Bye') → HiByeByeHi
// makeAbba('Yo', 'Alice') → YoAliceAliceYo
// makeAbba('What', 'Up') → WhatUpUpWhat

function makeAbba(a, b) {
  return `${a}${b}${b}${a}`;
}

// The web is built with HTML strings like <em>Yay</em> which draws Yay as italic text. In this example, the "em" tag makes <em> and </em> which surround the word "Yay". Given tag and word strings, create the HTML string with tags around the word, e.g. <em>Yay</em>.

// Examples

// makeTags('em', 'Yay') → <em>Yay</em>
// makeTags('em', 'Hello') → <em>Hello</em>
// makeTags('cite', 'Yay') → <cite>Yay</cite>

function makeTags(tag, word) {
  return `<${tag}>${word}</${tag}>`;
}

// Given an "out" string length 4, such as "<<>>", and a word, return a new string where the word is in the middle of the out string, e.g. "<>".
// Note: use str.slice(i, j) to extract the string starting at index i and going up to but not including index j.

// Examples

// makeOutWord('{{}}', 'Yay') → {{Yay}}
// makeOutWord('(())', 'WooHoo') → ((WooHoo))
// makeOutWord('[[]]', 'word') → [[word]]

function makeOutWord(out, word) {
  return `${out.slice(0,2)}${word}${out.slice(2)}`;
}

// Given a string, return a new string made of 3 copies of the last 2 chars of the original string. The string length will be at least 2.

// Examples

// extraEnd('Hello') → lololo
// extraEnd('ab') → ababab
// extraEnd('Hi') → HiHiHi

function extraEnd(str) {
  return str.slice(-2).repeat(3);
}

// Given a string, return the string made of its first two chars, so the string "Hello" yields "He". If the string is shorter than length 2, return whatever there is, so "X" yields "X", and the empty string "" yields the empty string "".

// Examples

// firstTwo('Hello') → He
// firstTwo('abcdefg') → ab
// firstTwo('ab') → ab

function firstTwo(str) {
  return str.length < 2 ? str : str.slice(0,2);
}

// Given a string of even length, return the first half. So the string "WooHoo" yields "Woo".

// Examples

// firstHalf('WooHoo') → Woo
// firstHalf('HelloThere') → Hello
// firstHalf('abcdefg') → abc

function firstHalf(str) {
  return str.slice(0, str.length/2);
}

// Given a string, return a version without the first and last char, so "Hello" yields "ell". The string length will be at least 2.

// Examples

// withoutEnd('Hello') → ell
// withoutEnd('java') → av
// withoutEnd('coding') → odin

function withoutEnd(str) {
  return str.slice(1, -1);
}

// Given 2 strings, a and b, return a string of the form short+long+short, with the shorter string on the outside and the longer string on the inside. The strings will not be the same length, but they may be empty (length 0).

// Examples

// comboString('Hello', 'hi') → hiHellohi
// comboString('Hi', 'Hello') → HiHelloHi
// comboString('aaa', 'b') → baaab

function comboString(a, b) {
  return a.length < b.length ? `${a}${b}${a}` : `${b}${a}${b}`;
}

// Given 2 strings, return their concatenation, except omit the first char of each. The strings will be at least length 1.

// Examples

// nonStart('Hello', 'There') → ellohere
// nonStart('java', 'code') → avaode
// nonStart('shotl', 'java') → hotlava

function nonStart(a, b) {
  return a.slice(1) + b.slice(1);
}

// Given a string, return a "rotated left 2" version where the first 2 chars are moved to the end. The string length will be at least 2.

// Examples

// left2('Hello') → lloHe
// left2('java') → vaja
// left2('Hi') → Hi

function left2(str) {
  return str.slice(2) + str.slice(0,2);
}

// Given a string, return a "rotated right 2" version where the last 2 chars are moved to the start. The string length will be at least 2.

// Examples

// right2('Hello') → loHel
// right2('java') → vaja
// right2('Hi') → Hi

function right2(str) {
  return str.slice(-2) + str.slice(0, -2);
}

// Given a string, return a string length 1 from its front, unless the parameter front is false, in which case return a string length 1 from its back. The string will be non-empty.

// Examples

// theEnd('Hello', true) → H
// theEnd('Hello', false) → o
// theEnd('oh', true) → o

function theEnd(str, front) {
  return front ? str[0] : str[str.length -1];
}

// Given a string, return a version without both the first and last char of the string. The string may be any length, including 0.

// Examples

// withoutEnd2('Hello') → ell
// withoutEnd2('abc') → b
// withoutEnd2('ab') →

function withoutEnd2(str) {
  return str.slice(1, -1);
}

// Given a string of even length, return a string made of the middle two chars, so the string "string" yields "ri". The string length will be at least 2. If the string is an odd length, just return the character at the middle of the string.
// Note: you can use Math.floor(num) to round a number down to the nearest integer.

// Examples

// middleTwo('string') → ri
// middleTwo('code') → od
// middleTwo('Practice') → ct

function middleTwo(str) {
  return str.length % 2 === 0 ? str.slice(str.length/2 -1, str.length/2 +1) : str[Math.floor(str.length/2)];
}

// Given a string, return true if it ends in "ly".

// Examples

// endsLy('oddly') → true
// endsLy('y') → false
// endsLy('oddl') → false

function endsLy(str) {
  return str.endsWith('ly');
}

// Given a string and a number n, return a string made of the first and last n chars from the string. The string length will be at least n.

// Examples

// nTwice('hello', 2) → helo
// nTwice('Chocolate', 3) → Choate
// nTwice('Chocolate', 1) → Ce

function nTwice(str, n) {
  if (n === 0) return "";
  return str.slice(0, n) + str.slice(-n);
}

// Given a string and an index, return a string length 2 starting at the given index. If the index is too big or too small to define a string length 2, use the first 2 chars. The string length will be at least 2.

// Examples

// twoChar('java', 0) → ja
// twoChar('java', 2) → va
// twoChar('java', 3) → ja

function twoChar(str, index) {
  if (index < 0 || index > str.length - 2) {
    return str.slice(0, 2);
  }
  return str.slice(index, index + 2);
}

// Given a string of odd length, return the string length 3 from its middle, so "Candy" yields "and". The string length will be at least 3.

// Examples

// middleThree('Candy') → and
// middleThree('and') → and
// middleThree('solving') → lvi

function middleThree(str) {
  const midIndex = Math.floor(str.length / 2);
  return str.slice(midIndex - 1, midIndex + 2);
}

// Given a string, return true if "bad" appears starting at index 0 or 1 in the string, such as with "badxxx" or "xbadxx" but not "xxbadxx". The string may be any length, including 0.

// Examples

// hasBad('badxx') → true
// hasBad('xbadxx') → true
// hasBad('xxbadxx') → false

function hasBad(str) {
  return str.startsWith('bad', 0) || str.startsWith('bad', 1);
}

// Given a string, return a string length 2 made of its first 2 chars. If the string length is less than 2, use '@' for the missing chars.

// Examples

// atFirst('hello') → he
// atFirst('hi') → hi
// atFirst('h') → h@

function atFirst(str) {
  if (str.length >= 2) {
    return str.slice(0, 2);
  } else if (str.length === 1) {
    return str + '@';
  } else {
    return '@@';
  }
}

// Given 2 strings, a and b, return a new string made of the first char of a and the last char of b, so "yo" and "java" yields "ya". If either string is length 0, use '@' for its missing char.

// Examples

// lastChars('last', 'chars') → ls
// lastChars('yo', 'java') → ya
// lastChars('hi', '') → h@

function lastChars(a, b) {
  const firstChar = a.length > 0 ? a[0] : '@';
  const lastChar = b.length > 0 ? b[b.length - 1] : '@';
  return firstChar + lastChar;
}

// Given two strings, append them together (known as "concatenation") and return the result. However, if the concatenation creates a double-char (the same character twice in a row), then omit one of the chars, so "abc" and "cat" yields "abcat". 

// Examples 

// conCat ('abc', 'cat') → abcat 
// conCat ('dog', 'cat') → dogcat
// conCat ('abc', '') → abc

function conCat(a, b) {
  if (a.length > 0 && b.length > 0 && a.charAt(a.length - 1) === b.charAt(0)){
    return a + b.slice(1);
  }
  return a + b;
}

// Given a string of any length, return a new string where the last 2 chars, if present, are swapped, so "coding" yields "codign". 

// Examples

// lastTwo ('coding') → codign
// lastTwo ('cat') → cta 
// lastTwo ('ab') ba

function lastTwo(str) {
  if (str.length < 2) {
    return str;
  }

  const front = str.slice(0, str.length -2);
  const secondLast = str.charAt(str.lenght - 2);
  const last = str.charAt(str.length - 1);

  return front + last + secondLast;
}

// Given a string, if the string begins with "red" or "blue" return that color string, otherwise return the empty string 

// Examples 

// seeColor ('redxx') → red 
// seeColor ('xxred')
// seeColor ('blueTimes') → blue 

function seeColor (str) {
  if (str.startsWith("red")){
    return "red";
  }
  if (str.startsWith("blue")){
    return "blue";
  }
  return "";
}


// Given a string, return true if the first 2 chars in the string also appear at the end of the string, such as with "edited". 

// Examples

// frontAgain ('edited') → true
// frontAgain ('edit') → false
// frontAgain ('ed') → true 

function frontAgain(str) {
  if (str.length < 2){
    return false;
  }
  return str.slice(0,2) === str.slice(-2);
}

// Given two srings, append them together (known as "concatenation") and return the result. However, if the strings are different lengths, omit chars from the longer string so it is the same length as the shorter string. So "Hello" and "Hi" yield "loHi". The strings may be any length. 

// Examples 

// minCat('Hello', 'Hi') → loHi
// minCat('Hello', 'Java') → ellojava
// minCat('Java', 'Hello') → javaello

function minCat(a,b) {
  const minLen = Math.min(a.length, b.length);
  const trimmedA = a.slice(a.length - minLen);
  const trimmedB = b.slice(b.length - minLen);
  return trimmedA + trimmedB;
}


// Given a string, return a new string made of 3 copies of the first 2 chars of the original string. The string may be any length. If there are fewer than 2 chars, use whatever is there.

// Examples

// extraFront('Hello') → HeHeHe
// extraFront('ab') → ababab
// extraFront('H') → HHH

function extraFront(str) {
  const firstTwo = str.slice(0, 2);
  return firstTwo + firstTwo + firstTwo;
}

// Given a string, if a length 2 substring appears at both its beginning and end, return a string without the substring at the beginning, so "HelloHe" yields "lloHe". The substring may overlap with itself, so "Hi" yields "". Otherwise, return the original string unchanged.

// Examples

// without2('HelloHe') → lloHe
// without2('HelloHi') → HelloHi
// without2('Hi') →

function without2(str) {
  if (str.length < 2) {
    return str;
  }
  const substring = str.slice(0, 2);
  if (str.endsWith(substring)) {
    return str.slice(2);
  }
  return str;
}

// Given a string, return a version without the first 2 chars. Except keep the first char if it is 'a' and keep the second char if it is 'b'. The string may be any length.
// Note: you can use str.slice(i, j), which will not throw an error if the indices are out of bounds.

// Examples

// deFront('Hello') → llo
// deFront('java') → va
// deFront('away') → aay

function deFront(str) {
  let result = '';
  if (str.length >= 1 && str[0] === 'a') {
    result += str[0];
  }
  if (str.length >= 2 && str[1] === 'b') {
    result += str[1];
  }
  return result + str.slice(2);
}

// Given a string and a second "word" string, we'll say that the word matches the string if it appears at the front of the string, except its first char does not need to match exactly. On a match, return the front of the string, or otherwise return the empty string. So, so with the string "hippo" the word "hi" returns "hi" and "xip" returns "hip". The word will be at least length 1.

// Examples

// startWord('hippo', 'hi') → hi
// startWord('hippo', 'xip') → hip
// startWord('hippo', 'i') → h

function startWord(str, word) {
  if (str.substring(1, word.length) === word.substring(1)) {
    return str.substring(0, word.length);
  }
  return "";
}


// Given a string, if the first or last chars are 'x', return the string without those 'x' chars, and otherwise return the string unchanged.

// Examples

// withoutX('xHix') → Hi
// withoutX('xHi') → Hi
// withoutX('Hxix') → Hxi

function withoutX(str) {
  if (str.length === 0) {
    return str;
  }
  if (str[0] === 'x') {
    str = str.slice(1);
  }
  if (str[str.length - 1] === 'x') {
    str = str.slice(0, -1);
  }
  return str;
}


// Given a string, if one or both of the first 2 chars is 'x', return the string without those 'x' chars, and otherwise return the string unchanged. This is a little harder than it looks.

// Examples

// withoutX2('xHi') → Hi
// withoutX2('Hxi') → Hi
// withoutX2('Hi') → Hi

function withoutX2(str) {
  let result = "";

  if (str.length > 0 && str.charAt(0) !== 'x') {
    result += str.charAt(0);
  }

  if (str.length > 1 && str.charAt(1) !== 'x') {
    result += str.charAt(1);
  }

  return result + str.substring(2);
}


// Given a string, return a string where for every char in the original, there are two chars.

// Examples

// doubleChar('The') → TThhee
// doubleChar('AAbb') → AAAAbbbb
// doubleChar('Hi-There') → HHii--TThheerree

function doubleChar(str) {
  let result = '';

  for (let i = 0; i < str.length; i++) {
    result += str[i] + str[i];
  }

  return result;
}


// Return the number of times that the string "hi" appears anywhere in the given string.

// Examples

// countHi('abc hi ho') → 1
// countHi('ABChi hi') → 2
// countHi('hihi') → 2

function countHi(str) {
  let count = 0;

  for (let i = 0; i < str.length - 1; i++) {
    if (str.substring(i, i + 2) === "hi") {
      count++;
    }
  }

  return count;
}

// Return true if the string "cat" and "dog" appear the same number of times in the given string.

// Examples

// catDog('catdog') → true
// catDog('catcat') → false
// catDog('1cat1cadodog') → true

function catDog(str) {
  let catCount = 0;
  let dogCount = 0;

  for (let i = 0; i < str.length - 2; i++) {
    if (str.substring(i, i + 3) === "cat") {
      catCount++;
    }
    if (str.substring(i, i + 3) === "dog") {
      dogCount++;
    }
  }

  return catCount === dogCount;
}


// Return the number of times that the string "code" appears anywhere in the given string, except we'll accept any letter for the 'd', so "cope" and "cooe" count.

// Examples

// countCode('aaacodebbb') → 1
// countCode('codexxcode') → 2
// countCode('cozexxcope') → 2

function countCode(str) {
 let count = 0;

  for (let i = 0; i <= str.length - 4; i++) {
    if (str.substring(i, i + 2) === "co" && str[i + 3] === "e") {
      count++;
    }
  }

  return count;
}


// Given two strings, return true if either of the strings appears at the very end of the other string, ignoring upper/lower case differences (in other words, the computation should not be "case sensitive"). Note: str.toLowerCase() returns the lowercase version of a string.

// Examples

// endOther('Hiabc', 'abc') → true
// endOther('AbC', 'HiaBc') → true
// endOther('abc', 'abXabc') → true

function endOther(a, b) {
  const lowerA = a.toLowerCase();
  const lowerB = b.toLowerCase();

  return lowerA.endsWith(lowerB) || lowerB.endsWith(lowerA);
}


// Return true if the given string contains an appearance of "xyz" where the xyz is not directly preceeded by a period(.). So "xxyz" counts but "x.xyz" does not.

// Examples

// xyzThere('abcxyz') → true
// xyzThere('abc.xyz') → false
// xyzThere('xyz.abc') → true

function xyzThere(str) {
  for (let i = 0; i <= str.length - 3; i++) {
    if (str.substring(i, i + 3) === "xyz" && (i === 0 || str[i - 1] !== ".")) {
      return true;
    }
  }
  return false;
}


// Return true if the given string contains a "bob" string, but where the middle 'o' char can be any char.

// Examples

// bobThere('abcbob') → true
// bobThere('b9b') → true
// bobThere('bac') → false

function bobThere(str) {
  for (let i = 0; i <= str.length - 3; i++) {
    if (str[i] === 'b' && str[i + 2] === 'b') {
      return true;
    }
  }
  return false;
}


// We'll say that a string is xy-balanced if for all the 'x' chars in the string, there exists a 'y' char somewhere later in the string. So "xxy" is balanced, but "xyx" is not. One 'y' can balance multiple 'x's. Return true if the given string is xy-balanced.

// Examples

// xyBalance('aaxbby') → true
// xyBalance('aaxbb') → false
// xyBalance('yaaxbb') → false


function xyBalance(str) {
  let lastXIndex = -1;
  let lastYIndex = -1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === 'x') {
      lastXIndex = i;
    } else if (str[i] === 'y') {
      lastYIndex = i;
    }
  }

  // If there are no 'x' characters, the string is balanced
  if (lastXIndex === -1) {
    return true;
  }

  // If there are no 'y' characters, the string is not balanced
  if (lastYIndex === -1) {
    return false;
  }

  // Check if all 'x' characters have a corresponding 'y' character later in the string
  return lastXIndex < lastYIndex;
}


// Given two strings, a and b, create a bigger string made of the first char of a, the first char of b, the second char of a, the second char of b, and so on. Any leftover chars go at the end of the result.

// Examples

// mixString('abc', 'xyz') → axbycz
// mixString('Hi', 'There') → HTihere
// mixString('xxxx', 'There') → xTxhxexre

function mixString(a, b) {
  let result = '';
  const maxLength = Math.max(a.length, b.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < a.length) {
      result += a[i];
    }
    if (i < b.length) {
      result += b[i];
    }
  }

  return result;
}


// Given a string and a number n, return a string made of n repetitions of the last n characters of the string. You may assume that n is between 0 and the length of the string, inclusive.

// Examples

// repeatEnd('Hello', 3) → llollollo
// repeatEnd('Hello', 2) → lolo
// repeatEnd('Hello', 1) → o

function repeatEnd(str, n) {
   const end = str.slice(-n);
  return end.repeat(n);
}


// Given a string and a number n, return a string made of the first n characters of the string, followed by the first n-1 characters of the string, and so on. You may assume that n is between 0 and the length of the string, inclusive (i.e. n >= 0 and n <= str.length ).

// Examples

// repeatFront('Chocolate', 4) → ChocChoChC
// repeatFront('Chocolate', 3) → ChoChC
// repeatFront('Ice Cream', 2) → IcI

function repeatFront(str, n) {
    let result = "";

  for (let i = n; i > 0; i--) {
    result += str.substring(0, i);
  }

  return result;
}

// Given two strings, word and a separator sep, return a big string made of count occurrences of the word, separated by the separator string.

// Examples

// repeatSeparator('Word', 'X', 3) → WordXWordXWord
// repeatSeparator('This', 'And', 2) → ThisAndThis
// repeatSeparator('This', 'And', 1) → This

function repeatSeparator(word, sep, count) {
  let result = "";

  for (let i = 0; i < count; i++) {
    result += word;

    if (i < count - 1) {
      result += sep;
    }
  }

  return result;
}


// Given a string, consider the prefix string made of the first N chars of the string. Does that prefix string appear somewhere else in the string? Assume that the string is not empty and that N is in the range 1..str.length.

// Examples

// prefixAgain('abXYabc', 1) → true
// prefixAgain('abXYabc', 2) → true
// prefixAgain('abXYabc', 3) → false

function prefixAgain(str, n) {
  const prefix = str.substring(0, n);

  for (let i = 1; i <= str.length - n; i++) {
    if (str.substring(i, i + n) === prefix) {
      return true;
    }
  }

  return false;
}


// Given a string, does "xyz" appear in the middle of the string? To define middle, we'll say that the number of chars to the left and right of the "xyz" must differ by at most one. This problem is harder than it looks.

// Examples

// xyzMiddle('AAxyzBB') → true
// xyzMiddle('AxyzBB') → true
// xyzMiddle('AxyzBBB') → false

function xyzMiddle(str) {
    
  
  for (let i = 0; i <= str.length - 3; i++) {
    if (str.substring(i, i + 3) === "xyz") {
      const left = i;
      const right = str.length - (i + 3);

      if (Math.abs(left - right) <= 1) {
        return true;
      }
    }
  }

  return false;
}


console.log()