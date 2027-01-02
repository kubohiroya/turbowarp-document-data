import {createFixedInputRegistration, fixedChoiceBinding} from '@kubohiroya/turbowarp-extension-data-editor';
import type {FixedInputBinding, FixedInputEditorOptions} from '@kubohiroya/turbowarp-extension-data-editor';
import {fixedInputBundle} from './fixed-input-schema.js';

const extensionId = 'kubohiroyadocumentdata';
const repository = 'turbowarp-document-data';
const choice = (opcode: string, argument: string, values: readonly string[]): FixedInputBinding =>
  fixedChoiceBinding({argument, schemaBundle: fixedInputBundle(opcode, argument), choices: values.map(value => ({value}))});
const editor = (opcode: string, bindings: readonly FixedInputBinding[]): FixedInputEditorOptions => ({
  apiVersion: 1, extensionId, editorId: `${opcode}-fixed-inputs`, opcodes: [`${extensionId}_${opcode}`],
  contractId: `${repository}/${opcode}`, contractRevision: 'fixed-inputs-v1', bindings,
  validationContext: () => ({consumerId: repository, nowMs: 0, settings: null})
});

export const fixedInputEditors: readonly FixedInputEditorOptions[] = [
  editor('serializeDocument', [choice('serializeDocument', 'FORMAT', ['html', 'markdown'])])
];

export const fixedInputRegistration = (scratch: unknown) => createFixedInputRegistration(scratch, () => fixedInputEditors);
