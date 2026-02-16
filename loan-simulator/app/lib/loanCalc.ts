export function calculateLoan(amount: number, rate: number, years: number, age?: number) {
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;

  const monthlyPayment =
    monthlyRate === 0
      ? (amount * 10000) / months
      : (amount * 10000 * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -months));

  let balance = amount * 10000;
  const yearly = [];

  for (let y = 1; y <= years; y++) {
    let principalSum = 0;
    let interestSum = 0;

    for (let m = 0; m < 12; m++) {
      const interest = balance * monthlyRate;
      const principal = monthlyPayment - interest;

      balance -= principal;

      principalSum += principal;
      interestSum += interest;

      if (balance <= 0) {
        balance = 0;
        break;
      }
    }

    yearly.push({
      year: y,
      age: age ? age + y - 1 : null,
      remaining: Math.max(balance, 0),
      principal: principalSum,
      interest: interestSum,
      payment: principalSum + interestSum,
    });

    if (balance <= 0) break;
  }

  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - amount * 10000;
  const payoffAge = age ? age + years - 1 : null;

  return { monthlyPayment, totalPayment, totalInterest, payoffAge, yearly };
}
