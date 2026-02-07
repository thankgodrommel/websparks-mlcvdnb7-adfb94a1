import { database } from './database';

export const generateReceiptNumber = async (): Promise<string> => {
  const prefix = 'MCR';
  const year = new Date().getFullYear();
  
  try {
    const lastNumber = await database.getReceiptNumber();
    let nextNumber = 1;
    
    if (lastNumber) {
      const lastYear = lastNumber.substring(3, 7);
      if (lastYear === year.toString()) {
        const lastSeq = parseInt(lastNumber.substring(7));
        nextNumber = lastSeq + 1;
      }
    }
    
    const receiptNumber = `${prefix}${year}${nextNumber.toString().padStart(6, '0')}`;
    await database.saveReceiptNumber(receiptNumber);
    
    return receiptNumber;
  } catch (error) {
    console.error('Error generating receipt number:', error);
    const fallbackNumber = `${prefix}${year}${Date.now().toString().slice(-6)}`;
    return fallbackNumber;
  }
};
