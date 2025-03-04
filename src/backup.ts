/* eslint-disable arrow-body-style */
/* eslint-disable max-len */
import { exec } from 'child_process';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as crypto from 'crypto';
import { promisify } from 'util';

const promisifiedExec = promisify(exec);
const logFilePath: string = 'backup_log.txt';

/**
 * Calculates a SHA-256 checksum for a given directory's contents.
 */
export const calculateDirectoryChecksum = async (directoryPath: string): Promise<string> => {
  try {
    const files = await fs.readdir(directoryPath);
    const fileContents = await Promise.all(
      files.map(async (file) => {
        const filePath = path.join(directoryPath, file);
        try {
          const content = await fs.readFile(filePath, 'utf8');
          return content;
        } catch {
          return ''; // Ignore unreadable files
        }
      })
    );

    return crypto.createHash('sha256').update(fileContents.join(''), 'utf8').digest('hex');
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Error calculating checksum:", errorMessage);
    return '';
  }
};

/**
 * Retrieves the last backup's hash from the log file.
 */
export const getLastBackupHash = async (logPath: string): Promise<string | null> => {
  try {
    const data = await fs.readFile(logPath, 'utf8');
    const lines = data.trim().split('\n');
    const lastLine = lines.pop();
    const match = lastLine?.match(/HASH: ([a-f0-9]+)/);
    return match ? match[1] : null;
  } catch {
    return null; // If log file doesn't exist or is unreadable, return null
  }
};

/**
 * Creates a compressed tar archive of the given directory.
 */
export const createArchive = async (sourceDir: string, destinationDir: string): Promise<void> => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFilePath = path.join(destinationDir, `backup-${timestamp}.tar.gz`);

  try {
    await promisifiedExec(`tar -czf "${backupFilePath}" -C "${sourceDir}" .`);

    const checksum = await calculateDirectoryChecksum(sourceDir);
    const logEntry = `${new Date().toISOString()}: SUCCESS: Backup created at ${backupFilePath}, HASH: ${checksum}\n`;
    await fs.appendFile(logFilePath, logEntry);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const logEntry = `${new Date().toISOString()}: FAILED: ${errorMessage}\n`;
    await fs.appendFile(logFilePath, logEntry);
    throw new Error(`Failed to create backup, error = ${errorMessage}`);
  }
};

/**
 * Runs the backup process, skipping if no changes are detected.
 */
export const runBackup = async (sourceDir: string, destinationDir: string): Promise<void> => {
  try {
    const currentChecksum = await calculateDirectoryChecksum(sourceDir);
    const lastBackupChecksum = await getLastBackupHash(logFilePath);

    if (currentChecksum === lastBackupChecksum) {
      process.stdout.write("No changes detected since last backup\n");
      return;
    }

    await fs.mkdir(destinationDir, { recursive: true });
    await createArchive(sourceDir, destinationDir);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error during backup process: ${errorMessage}\n`);
  }
};
