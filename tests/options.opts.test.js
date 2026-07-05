import * as commander from '../index.js';
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

// Test the `.opts()` way of accessing option values.
// Basic coverage of the main option types (leaving out negatable flags and options with optional values).

describe('Command.opts()', () => {
  test('when .version used then version not in opts', () => {
    const program = new commander.Command();
    const version = '0.0.1';
    program.version(version);
    program.parse(['node', 'test']);
    assert.deepEqual(program.opts(), {});
  });

  test('when boolean flag not specified then not in opts', () => {
    const program = new commander.Command();
    program.option('--pepper', 'add pepper');
    program.parse(['node', 'test']);
    assert.deepEqual(program.opts(), {});
  });

  test('when boolean flag specified then value true', () => {
    const program = new commander.Command();
    program.option('--pepper', 'add pepper');
    program.parse(['node', 'test', '--pepper']);
    assert.deepEqual(program.opts(), { pepper: true });
  });

  test('when option with required value not specified then not in opts', () => {
    const program = new commander.Command();
    program.option('--pepper <flavour>', 'add pepper');
    program.parse(['node', 'test']);
    assert.deepEqual(program.opts(), {});
  });

  test('when option with required value specified then value as specified', () => {
    const pepperValue = 'red';
    const program = new commander.Command();
    program.option('--pepper <flavour>', 'add pepper');
    program.parse(['node', 'test', '--pepper', pepperValue]);
    assert.deepEqual(program.opts(), { pepper: pepperValue });
  });

  test('when option with default value not specified then default value in opts', () => {
    const pepperDefault = 'red';
    const program = new commander.Command();
    program.option('--pepper <flavour>', 'add pepper', pepperDefault);
    program.parse(['node', 'test']);
    assert.deepEqual(program.opts(), { pepper: pepperDefault });
  });
});
