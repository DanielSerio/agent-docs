import chalk from 'chalk';

export function logInfo(message: string): void {
  console.log(chalk.blue('[🛈]'), message);
}

export function logSuccess(message: string): void {
  console.log(chalk.green('[✓]'), message);
}

export function logError(message: string): void {
  console.error(chalk.red('[✗]'), message);
}

export function logWarning(message: string): void {
  console.warn(chalk.yellow('[!]'), message);
}

export function logDryRun(message: string): void {
  console.log(chalk.gray('[dry-run]'), message);
}
