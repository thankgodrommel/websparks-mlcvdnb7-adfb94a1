export const numberToWords = (num: number): string => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (num === 0) return 'Zero';

  const convertHundreds = (n: number): string => {
    let str = '';
    let remaining = n;
    
    if (remaining > 99) {
      str += ones[Math.floor(remaining / 100)] + ' Hundred ';
      remaining %= 100;
    }
    if (remaining > 19) {
      str += tens[Math.floor(remaining / 10)] + ' ';
      remaining %= 10;
    } else if (remaining > 9) {
      str += teens[remaining - 10] + ' ';
      return str;
    }
    if (remaining > 0) {
      str += ones[remaining] + ' ';
    }
    return str;
  };

  let result = '';
  let integerPart = Math.floor(num);
  const decimalPart = Math.round((num - Math.floor(num)) * 100);

  if (integerPart >= 1000000) {
    result += convertHundreds(Math.floor(integerPart / 1000000)) + 'Million ';
    integerPart %= 1000000;
  }
  if (integerPart >= 1000) {
    result += convertHundreds(Math.floor(integerPart / 1000)) + 'Thousand ';
    integerPart %= 1000;
  }
  result += convertHundreds(integerPart);

  if (decimalPart > 0) {
    result += 'and ' + decimalPart + '/100 ';
  }

  return result.trim();
};
