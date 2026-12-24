import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { layoutFlag, mainDllPaths, removedApiFlags } from './assemblies.ts';
import type { DotnetAssembly } from './dotnet.ts';
import { readAssembly } from './dotnet.ts';

const assembly = (overrides: Partial<DotnetAssembly>): DotnetAssembly => ({
  name: 'MyMod',
  version: '1.0.0.0',
  references: [],
  typeUses: [],
  memberUses: [],
  types: [],
  ...overrides,
});

describe('layoutFlag', () => {
  it('accepts the folders RedLoader reads', () => {
    expect(layoutFlag(['MyMod.dll', 'MyMod/manifest.json'])).toBeNull();
    expect(layoutFlag(['Mods/MyMod.dll', 'Mods/MyMod/manifest.json', 'readme.txt'])).toBeNull();
    expect(layoutFlag(['Libs/MyLib.dll', 'Libs/MyLib/manifest.json'])).toBeNull();
    expect(layoutFlag(['mods/mymod.dll', 'Mods/MyMod/Manifest.json'])).toBeNull();
  });

  it('reports an extra folder and a DLL without its folder', () => {
    expect(layoutFlag(['MyMod 1.2/MyMod.dll', 'MyMod 1.2/MyMod/manifest.json'])).toMatchObject({
      code: 'folder_layout',
      severity: 'notice',
      path: 'MyMod 1.2/MyMod.dll',
      detail: 'Mods/MyMod.dll, Mods/MyMod/manifest.json',
    });
    expect(layoutFlag(['manifest.json', 'MyMod.dll'])?.path).toBe('MyMod.dll');
    expect(layoutFlag(['Mods/Mods/MyMod.dll', 'Mods/Mods/MyMod/manifest.json'])).not.toBeNull();
  });

  it('has nothing to say about a zip without DLLs', () => {
    expect(layoutFlag(['Skins/manifest.json', 'Skins/a.png'])).toBeNull();
  });

  it('only takes the DLLs with a manifest beside them', () => {
    expect(mainDllPaths(['Mods/A.dll', 'Mods/A/manifest.json', 'Mods/A/lib/B.dll', 'Mods/C.dll'])).toEqual([
      'Mods/A.dll',
    ]);
  });
});

describe('removedApiFlags', () => {
  it('finds removed types and methods, not the ones that replaced them', () => {
    const old = assembly({
      typeUses: [{ assembly: 'RedLoader', type: 'RedLoader.MelonBase' }],
      memberUses: [
        {
          assembly: 'RedLoader',
          type: 'RedLoader.Coroutines',
          member: 'Start',
          signature: 'System.Object(System.Collections.IEnumerator)',
        },
      ],
    });
    expect(removedApiFlags([{ path: 'Mods/MyMod.dll', assembly: old }])).toEqual([
      {
        code: 'api_removed',
        severity: 'notice',
        path: 'Mods/MyMod.dll',
        detail: 'RedLoader.MelonBase, RedLoader.Coroutines.Start',
      },
    ]);
    const current = assembly({
      memberUses: [
        {
          assembly: 'RedLoader',
          type: 'RedLoader.Coroutines',
          member: 'Start',
          signature: 'RedLoader.Coroutines/CoroutineToken(System.Collections.IEnumerator)',
        },
      ],
    });
    expect(removedApiFlags([{ path: 'Mods/MyMod.dll', assembly: current }])).toEqual([]);
  });
});

describe('readAssembly', () => {
  it('returns null for anything that is not a managed assembly', () => {
    expect(readAssembly(Buffer.alloc(0))).toBeNull();
    expect(readAssembly(Buffer.from('MZ'))).toBeNull();
    expect(readAssembly(Buffer.alloc(4096, 0x4d))).toBeNull();
    // A real native binary: the Node executable's first megabyte.
    expect(readAssembly(readFileSync(process.execPath).subarray(0, 1 << 20))).toBeNull();
  });

  it('never throws on a damaged file', () => {
    const require = createRequire(import.meta.url);
    const source = readFileSync(require.resolve('./fixtures/BaldCompanions.dll'));
    const whole = readAssembly(source);
    expect(whole).toMatchObject({
      name: 'BaldCompanions',
      references: expect.arrayContaining(['RedLoader', 'SonsSdk']),
    });
    for (let i = 0; i < source.length; i += 7) {
      const damaged = Buffer.from(source);
      damaged[i] = damaged[i] === 0xff ? 0 : 0xff;
      expect(() => readAssembly(damaged)).not.toThrow();
      expect(() => readAssembly(source.subarray(0, i))).not.toThrow();
    }
  });
});
