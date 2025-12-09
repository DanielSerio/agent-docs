export class AgentDocsError extends Error {
  constructor(
    message: string,
    public readonly exitCode: number = 1
  ) {
    super(message);
    this.name = 'AgentDocsError';
  }
}

export class ConfigError extends AgentDocsError {
  constructor(message: string) {
    super(message, 1);
    this.name = 'ConfigError';
  }
}

export class TemplateError extends AgentDocsError {
  constructor(message: string) {
    super(message, 1);
    this.name = 'TemplateError';
  }
}

export class PlaceholderError extends AgentDocsError {
  constructor(message: string) {
    super(message, 1);
    this.name = 'PlaceholderError';
  }
}

export class FileSystemError extends AgentDocsError {
  constructor(message: string) {
    super(message, 1);
    this.name = 'FileSystemError';
  }
}
