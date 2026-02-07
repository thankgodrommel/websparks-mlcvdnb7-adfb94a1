const DB_NAME = 'MiltonCollegeDB';
const DB_VERSION = 1;
const STORE_NAME = 'settings';

interface DBSettings {
  id: string;
  value: string;
}

class Database {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        reject(new Error('Failed to open database'));
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
    });
  }

  async saveLogo(logoData: string): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      
      const data: DBSettings = {
        id: 'schoolLogo',
        value: logoData
      };

      const request = store.put(data);

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = () => {
        reject(new Error('Failed to save logo'));
      };
    });
  }

  async getLogo(): Promise<string | null> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get('schoolLogo');

      request.onsuccess = () => {
        const result = request.result as DBSettings | undefined;
        resolve(result ? result.value : null);
      };

      request.onerror = () => {
        reject(new Error('Failed to retrieve logo'));
      };
    });
  }

  async saveReceiptNumber(receiptNumber: string): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      
      const data: DBSettings = {
        id: 'lastReceiptNumber',
        value: receiptNumber
      };

      const request = store.put(data);

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = () => {
        reject(new Error('Failed to save receipt number'));
      };
    });
  }

  async getReceiptNumber(): Promise<string | null> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get('lastReceiptNumber');

      request.onsuccess = () => {
        const result = request.result as DBSettings | undefined;
        resolve(result ? result.value : null);
      };

      request.onerror = () => {
        reject(new Error('Failed to retrieve receipt number'));
      };
    });
  }

  async clearAllData(): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.clear();

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = () => {
        reject(new Error('Failed to clear data'));
      };
    });
  }
}

export const database = new Database();
