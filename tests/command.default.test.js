import * as commander from '../index.js';
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

describe('default action command', () => {
  function makeProgram(t) {
    const program = new commander.Command();
    const actionMock = t.mock.fn();
    program.command('other');
    program
      .command('default', { isDefault: true })
      .allowUnknownOption()
      .allowExcessArguments()
      .action(actionMock);
    return { program, actionMock };
  }

  test('when default subcommand and no command then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });

  test('when default subcommand and unrecognised argument then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js an-argument'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });

  test('when default subcommand and unrecognised option then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js --an-option'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });
});

describe('default added command', () => {
  function makeProgram(t) {
    const actionMock = t.mock.fn();
    const defaultCmd = new commander.Command('default')
      .allowUnknownOption()
      .allowExcessArguments()
      .action(actionMock);

    const program = new commander.Command();
    program.command('other');
    program.addCommand(defaultCmd, { isDefault: true });
    return { program, actionMock };
  }

  test('when default subcommand and no command then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });

  test('when default subcommand and unrecognised argument then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js an-argument'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });

  test('when default subcommand and unrecognised option then call default', (t) => {
    const { program, actionMock } = makeProgram(t);
    program.parse('node test.js --an-option'.split(' '));
    assert.equal(actionMock.mock.callCount(), 1);
  });
});
