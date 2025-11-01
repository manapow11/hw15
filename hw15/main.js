const average = (numbers) => {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return 'Не передали числа';
  }

  let sum = 0;
  for (const n of numbers) {
    sum += n;
  }

  return sum / numbers.length;
};

console.log(average(
  [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]));