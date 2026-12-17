export class Logger {
  static info(message: string) {
    console.log(`[INFO] ${message}`);
  }

  static success(message: string) {
    console.log(`[PASS] ${message}`);
  }

  static warn(message: string) {
    console.warn(`[WARN] ${message}`);
  }
}
