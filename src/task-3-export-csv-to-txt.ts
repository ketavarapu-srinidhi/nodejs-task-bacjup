import fs from 'fs';
import csv from 'csvtojson';

/**
 * Exports a CSV file to a TXT file using streams.
 * @param {string} csvPath - The path to the source CSV file.
 * @param {string} txtPath - The path to the destination TXT file.
 * @returns {Promise<boolean>} - A promise that resolves to true when export is done.
 */
export const exportCsvToTxt = (csvPath: string, txtPath: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const readStream = fs.createReadStream(csvPath);
    const writeStream = fs.createWriteStream(txtPath);

    readStream.on('error', (err) => reject(new Error(`Failed to read CSV file: ${err.message}`)));
    writeStream.on('error', (err) => reject(new Error(`Failed to write TXT file: ${err.message}`)));

    // Ensure proper async handling
    Promise.resolve(csv({ delimiter: ';' }).fromStream(readStream))
      .then((jsonArray: any[]) => {
        try {
          jsonArray.forEach((jsonData) => {
            const formattedData = JSON.stringify({
              book: jsonData.Book,
              author: jsonData.Author,
              price: parseFloat(jsonData.Price.replace(',', '.')),
            });

            if (!writeStream.write(formattedData + '\n')) {
              writeStream.once('drain', () => {});
            }
          });

          writeStream.end(() => resolve(true)); // Only resolve after ensuring no errors
        } catch (error) {
          writeStream.destroy();
          reject(error);
        }
      })
      .catch((err) => {
        writeStream.destroy();
        reject(err);
      });
  });
};



// Example usage
const csvFilePath = 'C:/Users/ketavarapu_srinidhi/Desktop/nodejs-gmp-template/src/assets/books.csv';
const txtFilePath = 'C:/Users/ketavarapu_srinidhi/Desktop/nodejs-gmp-template/src/assets/books.txt';

exportCsvToTxt(csvFilePath, txtFilePath)
  .then(() => console.log('Export successful'))
  .catch((err) => console.error('Export failed:', err));
