import { describe, it, expect } from 'bun:test';
import { replacePlaceholders } from './strings.ts';
import type { Config } from '../config/schema.ts';

const testConfig: Config = {
  project: {
    name: {
      url: 'test-project',
      verbose: 'Test Project'
    },
    version: '1.0.0',
    description: {
      summary: 'A test',
      verbose: 'A test project'
    }
  }
};

describe('replacePlaceholders', () => {
  it('should replace simple placeholders', () => {
    const content = 'Version: [{project.version}]';
    const result = replacePlaceholders(content, testConfig);
    expect(result).toBe('Version: 1.0.0');
  });

  it('should replace nested placeholders', () => {
    const content = 'Name: [{project.name.verbose}]';
    const result = replacePlaceholders(content, testConfig);
    expect(result).toBe('Name: Test Project');
  });

  it('should replace multiple placeholders', () => {
    const content = '[{project.name.verbose}] v[{project.version}]';
    const result = replacePlaceholders(content, testConfig);
    expect(result).toBe('Test Project v1.0.0');
  });

  it('should throw error for missing placeholders', () => {
    const content = '[{project.missing}]';
    expect(() => replacePlaceholders(content, testConfig)).toThrow();
  });

  it('should throw error for placeholders exceeding max depth', () => {
    const content = '[{project.name.verbose.too.deep}]';
    expect(() => replacePlaceholders(content, testConfig)).toThrow('exceeds maximum depth');
  });
});
