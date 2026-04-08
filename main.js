// 1
// function findClosestPair(arr, R) {
//   if (arr.length < 2) return [];

//   let closestPair = [arr[0], arr[1]];
//   let minDifference = Math.abs((arr[0] + arr[1]) - R);

//   for (let i = 1; i < arr.length - 1; i++) {
//     let currentSum = arr[i] + arr[i + 1];
//     let currentDifference = Math.abs(currentSum - R);

//     if (currentDifference < minDifference) {
//       minDifference = currentDifference;
//       closestPair = [arr[i], arr[i + 1]];
//     }
//   }

//   return closestPair;
// }
// 2
// function replaceEvens(arr) {
//   const firstEven = arr.find(num => num % 2 === 0);

//   if (firstEven === undefined) {
//     return arr;
//   }

//   return arr.map(num => (num % 2 === 0 ? num + firstEven : num));
// }
// // 3
// function replaceOdds(arr) {
//   let lastOdd;
//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 !== 0) {
//       lastOdd = arr[i];
//       break;
//     }
//   }

//   if (lastOdd === undefined) {
//     return arr;
//   }

//   return arr.map(num => (num % 2 !== 0 ? num + lastOdd : num));
// }
// 4
// function swapMinMax(arr) {
//   if (arr.length < 2) return arr;

//   let minIdx = 0;
//   let maxIdx = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) {
//       minIdx = i;
//     }
//     if (arr[i] > arr[maxIdx]) {
//       maxIdx = i;
//     }
//   }

//   let temp = arr[minIdx];
//   arr[minIdx] = arr[maxIdx];
//   arr[maxIdx] = temp;

//   return arr;
// }
// 5
// function zeroMiddle(arr) {
//   if (arr.length < 3) return arr;

//   let minIdx = 0;
//   let maxIdx = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) {
//       minIdx = i;
//     }
//     if (arr[i] > arr[maxIdx]) {
//       maxIdx = i;
//     }
//   }

//   // Qaysi biri kichik indeks bo'lsa o'shandan boshlab,
//   // kattasigacha bo'lgan oraliqni nollaymiz
//   let start = Math.min(minIdx, maxIdx);
//   let end = Math.max(minIdx, maxIdx);

//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0;
//   }

//   return arr;
// }
// 6
// function reverseMiddle(arr) {
//   if (arr.length < 2) return arr;

//   let minIdx = 0;
//   let maxIdx = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) minIdx = i;
//     if (arr[i] > arr[maxIdx]) maxIdx = i;
//   }

//   let start = Math.min(minIdx, maxIdx);
//   let end = Math.max(minIdx, maxIdx);

//   let middlePart = arr.slice(start, end + 1).reverse();

//   arr.splice(start, middlePart.length, ...middlePart);

//   return arr;
// }
// 7
// function removeNumber(arr, k) {
//   return [...arr.slice(0, k), ...arr.slice(k + 1)];
// }
// 8
// function removeDuplicate(arr) {
//   return arr.filter((item, index) => item !== arr[index - 1]);
// }
// 9
// function threeElements(arr) {
//   const counts = {};
//   const result = [];
//   for (const num of arr) {
//     counts[num] = (counts[num] || 0) + 1;
//   }
//   for (const num in counts) {
//     if (counts[num] >= 3) {
//       result.push(Number(num));
//     }
//   }

//   return result;
// }
// 10
// function arrayIndexSum(arr) {
//   let sum = 0;
  
//   for (let i = 0; i < arr.length; i += 2) {
//     sum += i;
//   }
  
//   return sum;
// }