/**
 * Minimal reader of .NET assembly metadata (ECMA-335 II.24): what a mod's DLL is called, which
 * assemblies it references and which types and members of them it uses. Nothing is executed or
 * loaded, only the metadata tables are read, so an uploaded DLL is just data here.
 *
 * Returns null for anything that is not a readable managed assembly (native DLLs, obfuscated or
 * damaged files): the checks built on it are advice, never a reason to refuse a file.
 */

export interface TypeUse {
  /** Assembly the type comes from (`RedLoader`). */
  assembly: string;
  /** Full name, nested types joined with `/` (`RedLoader.Utils.Paths/Kind`). */
  type: string;
}

export interface MemberUse extends TypeUse {
  member: string;
  /**
   * Signature of a method (`System.Object(System.Int32,System.Boolean)`), or null for a field. The
   * return type is part of it: the runtime refuses a call when only that changed.
   */
  signature: string | null;
}

export interface DotnetAssembly {
  name: string;
  version: string;
  /** Names of the referenced assemblies. */
  references: string[];
  typeUses: TypeUse[];
  memberUses: MemberUse[];
  /** Types defined in the assembly. */
  types: string[];
}

export interface DotnetDefinitions extends DotnetAssembly {
  /** Methods and fields defined, by type (`name returns(params)` or `name`). */
  members: Map<string, Set<string>>;
}

/** Column kinds of the metadata tables: a byte count, a heap, a table index or a coded index. */
type Column =
  | 2
  | 4
  | 'S'
  | 'G'
  | 'B'
  | { table: number }
  | { coded: readonly [bits: number, tables: readonly number[]] };

const t = (table: number): Column => ({ table });
const c = (bits: number, ...tables: number[]): Column => ({ coded: [bits, tables] });

const TYPE_DEF_OR_REF = c(2, 0x02, 0x01, 0x1b);
const HAS_CUSTOM_ATTRIBUTE = c(
  5,
  ...[0x06, 0x04, 0x01, 0x02, 0x08, 0x09, 0x0a, 0x00, 0x0e, 0x17, 0x14, 0x11, 0x1a, 0x1b, 0x20, 0x23, 0x26, 0x27],
  ...[0x28, 0x2a, 0x2c, 0x2b],
);
const IMPLEMENTATION = c(2, 0x26, 0x23, 0x27);

/** ECMA-335 II.22, tables 0x00 to 0x2c. */
const SCHEMA: readonly (readonly Column[])[] = [
  [2, 'S', 'G', 'G', 'G'], // Module
  [c(2, 0x00, 0x1a, 0x23, 0x01), 'S', 'S'], // TypeRef
  [4, 'S', 'S', TYPE_DEF_OR_REF, t(0x04), t(0x06)], // TypeDef
  [t(0x04)], // FieldPtr
  [2, 'S', 'B'], // Field
  [t(0x06)], // MethodPtr
  [4, 2, 2, 'S', 'B', t(0x08)], // MethodDef
  [t(0x08)], // ParamPtr
  [2, 2, 'S'], // Param
  [t(0x02), TYPE_DEF_OR_REF], // InterfaceImpl
  [c(3, 0x02, 0x01, 0x1a, 0x06, 0x1b), 'S', 'B'], // MemberRef
  [2, c(2, 0x04, 0x08, 0x17), 'B'], // Constant
  [HAS_CUSTOM_ATTRIBUTE, c(3, 0x06, 0x0a), 'B'], // CustomAttribute
  [c(1, 0x04, 0x08), 'B'], // FieldMarshal
  [2, c(2, 0x02, 0x06, 0x20), 'B'], // DeclSecurity
  [2, 4, t(0x02)], // ClassLayout
  [4, t(0x04)], // FieldLayout
  ['B'], // StandAloneSig
  [t(0x02), t(0x14)], // EventMap
  [t(0x14)], // EventPtr
  [2, 'S', TYPE_DEF_OR_REF], // Event
  [t(0x02), t(0x17)], // PropertyMap
  [t(0x17)], // PropertyPtr
  [2, 'S', 'B'], // Property
  [2, t(0x06), c(1, 0x14, 0x17)], // MethodSemantics
  [t(0x02), c(1, 0x06, 0x0a), c(1, 0x06, 0x0a)], // MethodImpl
  ['S'], // ModuleRef
  ['B'], // TypeSpec
  [2, c(1, 0x04, 0x06), 'S', t(0x1a)], // ImplMap
  [4, t(0x04)], // FieldRVA
  [4, 4], // EncLog
  [4], // EncMap
  [4, 2, 2, 2, 2, 4, 'B', 'S', 'S'], // Assembly
  [4], // AssemblyProcessor
  [4, 4, 4], // AssemblyOS
  [2, 2, 2, 2, 4, 'B', 'S', 'S', 'B'], // AssemblyRef
  [4, t(0x23)], // AssemblyRefProcessor
  [4, 4, 4, t(0x23)], // AssemblyRefOS
  [4, 'S', 'B'], // File
  [4, 4, 'S', 'S', IMPLEMENTATION], // ExportedType
  [4, 4, 'S', IMPLEMENTATION], // ManifestResource
  [t(0x02), t(0x02)], // NestedClass
  [2, 2, c(1, 0x02, 0x06), 'S'], // GenericParam
  [c(1, 0x06, 0x0a), 'B'], // MethodSpec
  [t(0x2a), TYPE_DEF_OR_REF], // GenericParamConstraint
];

const PRIMITIVES: Readonly<Record<number, string>> = {
  1: 'System.Void',
  2: 'System.Boolean',
  3: 'System.Char',
  4: 'System.SByte',
  5: 'System.Byte',
  6: 'System.Int16',
  7: 'System.UInt16',
  8: 'System.Int32',
  9: 'System.UInt32',
  10: 'System.Int64',
  11: 'System.UInt64',
  12: 'System.Single',
  13: 'System.Double',
  14: 'System.String',
  22: 'System.TypedReference',
  24: 'System.IntPtr',
  25: 'System.UIntPtr',
  28: 'System.Object',
};

/** Finds the metadata root through the PE headers and the CLI header. */
function metadataRoot(b: Buffer): number {
  if (b.length < 0x100 || b.readUInt16LE(0) !== 0x5a4d) throw new Error('not a PE file');
  const pe = b.readUInt32LE(0x3c);
  if (b.readUInt32LE(pe) !== 0x4550) throw new Error('not a PE file');
  const sections = b.readUInt16LE(pe + 6);
  const optional = pe + 24;
  const sectionTable = optional + b.readUInt16LE(pe + 20);
  const directories = optional + (b.readUInt16LE(optional) === 0x20b ? 112 : 96);
  const offsetOf = (rva: number): number => {
    for (let i = 0; i < sections; i++) {
      const s = sectionTable + i * 40;
      const start = b.readUInt32LE(s + 12);
      const size = Math.max(b.readUInt32LE(s + 8), b.readUInt32LE(s + 16));
      if (rva >= start && rva < start + size) return rva - start + b.readUInt32LE(s + 20);
    }
    throw new Error('address outside the sections');
  };
  const cli = b.readUInt32LE(directories + 14 * 8);
  if (cli === 0) throw new Error('not a managed assembly');
  return offsetOf(b.readUInt32LE(offsetOf(cli) + 8));
}

class Metadata {
  readonly #b: Buffer;
  readonly #rows: number[] = new Array(64).fill(0);
  readonly #start: number[] = new Array(64).fill(0);
  readonly #width: number[] = new Array(64).fill(0);
  /** Offset and byte width of each column, by table. */
  readonly #columns: Array<Array<[offset: number, width: number]>> = [];
  readonly #heaps = new Map<string, readonly [start: number, size: number]>();

  constructor(b: Buffer) {
    this.#b = b;
    const root = metadataRoot(b);
    if (b.readUInt32LE(root) !== 0x424a5342) throw new Error('no metadata');
    let at = root + 16 + b.readUInt32LE(root + 12);
    const streams = b.readUInt16LE(at + 2);
    at += 4;
    for (let i = 0; i < streams; i++) {
      const start = root + b.readUInt32LE(at);
      const size = b.readUInt32LE(at + 4);
      const end = b.indexOf(0, at + 8);
      const name = b.toString('latin1', at + 8, end);
      this.#heaps.set(name, [start, size]);
      at += 8 + ((end - at - 8 + 4) & ~3);
    }
    const tables = this.#heaps.get('#~') ?? this.#heaps.get('#-');
    if (!tables) throw new Error('no metadata tables');
    this.#layout(tables[0]);
  }

  #layout(start: number): void {
    const b = this.#b;
    const heapSizes = b.readUInt8(start + 6);
    const valid = b.readBigUInt64LE(start + 8);
    let at = start + 24;
    for (let i = 0; i < 64; i++) {
      if ((valid >> BigInt(i)) & 1n) {
        this.#rows[i] = b.readUInt32LE(at);
        at += 4;
      }
    }
    const widthOf = (column: Column): number => {
      if (typeof column === 'number') return column;
      if (column === 'S') return heapSizes & 1 ? 4 : 2;
      if (column === 'G') return heapSizes & 2 ? 4 : 2;
      if (column === 'B') return heapSizes & 4 ? 4 : 2;
      if ('table' in column) return (this.#rows[column.table] ?? 0) < 0x10000 ? 2 : 4;
      const [bits, tables] = column.coded;
      return Math.max(...tables.map((id) => this.#rows[id] ?? 0)) < 1 << (16 - bits) ? 2 : 4;
    };
    for (let i = 0; i < SCHEMA.length; i++) {
      let offset = 0;
      this.#columns[i] = (SCHEMA[i] ?? []).map((column) => {
        const width = widthOf(column);
        const cell: [number, number] = [offset, width];
        offset += width;
        return cell;
      });
      this.#width[i] = offset;
      this.#start[i] = at;
      at += offset * (this.#rows[i] ?? 0);
    }
    if (at > b.length) throw new Error('truncated tables');
  }

  count(table: number): number {
    return this.#rows[table] ?? 0;
  }

  /** Cell of a 1-based row. */
  cell(table: number, row: number, column: number): number {
    const spec = this.#columns[table]?.[column];
    if (!spec || row < 1 || row > this.count(table)) throw new Error('row outside the table');
    const at = (this.#start[table] ?? 0) + (row - 1) * (this.#width[table] ?? 0) + spec[0];
    return spec[1] === 2 ? this.#b.readUInt16LE(at) : this.#b.readUInt32LE(at);
  }

  string(index: number): string {
    const [start, size] = this.#heaps.get('#Strings') ?? [0, 0];
    if (index >= size) throw new Error('string outside the heap');
    const end = this.#b.indexOf(0, start + index);
    return this.#b.toString('utf8', start + index, Math.min(end < 0 ? start + size : end, start + index + 1024));
  }

  blob(index: number): Buffer {
    const [start, size] = this.#heaps.get('#Blob') ?? [0, 0];
    if (index >= size) throw new Error('blob outside the heap');
    const [length, used] = compressed(this.#b, start + index);
    return this.#b.subarray(start + index + used, start + index + used + length);
  }

  /** Owner table and row of a coded index. */
  decode(table: number, row: number, column: number): readonly [table: number, row: number] {
    const spec = SCHEMA[table]?.[column];
    if (typeof spec !== 'object' || !('coded' in spec)) throw new Error('not a coded index');
    const value = this.cell(table, row, column);
    const [bits, tables] = spec.coded;
    return [tables[value & ((1 << bits) - 1)] ?? -1, value >>> bits];
  }
}

/** Compressed unsigned integer of a signature (II.23.2): value and bytes read. */
function compressed(b: Buffer, at: number): readonly [value: number, used: number] {
  const first = b.readUInt8(at);
  if ((first & 0x80) === 0) return [first, 1];
  if ((first & 0x40) === 0) return [((first & 0x3f) << 8) | b.readUInt8(at + 1), 2];
  return [((first & 0x1f) << 24) | (b.readUInt8(at + 1) << 16) | b.readUInt16BE(at + 2), 4];
}

/** Longest chain of nested types followed (a damaged file may contain a cycle). */
const MAX_NESTING = 16;

class Reader {
  readonly m: Metadata;
  readonly #enclosing = new Map<number, number>();

  constructor(buffer: Buffer) {
    this.m = new Metadata(buffer);
    for (let i = 1; i <= this.m.count(0x29); i++) this.#enclosing.set(this.m.cell(0x29, i, 0), this.m.cell(0x29, i, 1));
  }

  #name(table: 0x01 | 0x02, row: number): string {
    const name = this.m.string(this.m.cell(table, row, 1));
    const ns = this.m.string(this.m.cell(table, row, 2));
    return ns ? `${ns}.${name}` : name;
  }

  typeRef(row: number, depth = 0): TypeUse | null {
    const [scope, owner] = this.m.decode(0x01, row, 0);
    const name = this.#name(0x01, row);
    if (scope === 0x23) return { assembly: this.m.string(this.m.cell(0x23, owner, 6)), type: name };
    if (scope === 0x01 && depth < MAX_NESTING) {
      const parent = this.typeRef(owner, depth + 1);
      return parent && { assembly: parent.assembly, type: `${parent.type}/${name}` };
    }
    return null;
  }

  typeDef(row: number, depth = 0): string {
    const parent = this.#enclosing.get(row);
    const name = this.#name(0x02, row);
    return parent && depth < MAX_NESTING ? `${this.typeDef(parent, depth + 1)}/${name}` : name;
  }

  /** `returns(params)` of a method signature, or null for a field. */
  signature(signature: Buffer): string | null {
    let at = 0;
    const next = (): number => {
      const [value, used] = compressed(signature, at);
      at += used;
      return value;
    };
    const convention = signature.readUInt8(at++);
    if ((convention & 0x0f) === 0x06) return null;
    if (convention & 0x10) next();
    const count = next();
    const type = (depth: number): string => {
      if (depth > MAX_NESTING) throw new Error('signature too deep');
      const element = signature.readUInt8(at++);
      const primitive = PRIMITIVES[element];
      if (primitive) return primitive;
      switch (element) {
        case 0x0f: // pointer
          return `${type(depth + 1)}*`;
        case 0x10: // by reference
          return `${type(depth + 1)}&`;
        case 0x11: // value type
        case 0x12: {
          // class
          const token = next();
          const row = token >>> 2;
          if ((token & 3) === 1) return this.typeRef(row)?.type ?? '?';
          return (token & 3) === 0 ? this.typeDef(row) : '?';
        }
        case 0x13: // type parameter
          return `!${next()}`;
        case 0x1e: // method type parameter
          return `!!${next()}`;
        case 0x15: {
          // generic instance
          const base = type(depth + 1);
          const args: string[] = [];
          for (let n = next(); n > 0; n--) args.push(type(depth + 1));
          return `${base}<${args.join(',')}>`;
        }
        case 0x1d: // vector
          return `${type(depth + 1)}[]`;
        case 0x1f: // required modifier
        case 0x20: // optional modifier
          next();
          return type(depth + 1);
        case 0x45: // pinned
          return type(depth + 1);
        default:
          throw new Error('unsupported signature');
      }
    };
    const returns = type(0);
    const out: string[] = [];
    for (let i = 0; i < count; i++) out.push(type(0));
    return `${returns}(${out.join(',')})`;
  }

  signatureOrUnknown(blob: number): string | null {
    try {
      return this.signature(this.m.blob(blob));
    } catch {
      return '?';
    }
  }

  assembly(): DotnetAssembly {
    const { m } = this;
    if (m.count(0x20) !== 1) throw new Error('not an assembly');
    const references: string[] = [];
    for (let i = 1; i <= m.count(0x23); i++) references.push(m.string(m.cell(0x23, i, 6)));
    const typeUses: TypeUse[] = [];
    for (let i = 1; i <= m.count(0x01); i++) {
      const use = this.typeRef(i);
      if (use) typeUses.push(use);
    }
    const memberUses: MemberUse[] = [];
    for (let i = 1; i <= m.count(0x0a); i++) {
      const [parent, row] = m.decode(0x0a, i, 0);
      const use = parent === 0x01 ? this.typeRef(row) : null;
      if (!use) continue;
      memberUses.push({
        ...use,
        member: m.string(m.cell(0x0a, i, 1)),
        signature: this.signatureOrUnknown(m.cell(0x0a, i, 2)),
      });
    }
    const types: string[] = [];
    for (let i = 1; i <= m.count(0x02); i++) types.push(this.typeDef(i));
    return {
      name: m.string(m.cell(0x20, 1, 7)),
      version: [1, 2, 3, 4].map((column) => m.cell(0x20, 1, column)).join('.'),
      references: [...new Set(references)],
      typeUses,
      memberUses,
      types,
    };
  }

  definitions(): DotnetDefinitions {
    const { m } = this;
    const members = new Map<string, Set<string>>();
    const total = m.count(0x02);
    for (let i = 1; i <= total; i++) {
      const own = new Set<string>();
      const last = (column: number, table: number) => (i < total ? m.cell(0x02, i + 1, column) : m.count(table) + 1);
      for (let f = m.cell(0x02, i, 4); f < last(4, 0x04); f++) own.add(m.string(m.cell(0x04, f, 1)));
      for (let d = m.cell(0x02, i, 5); d < last(5, 0x06); d++) {
        own.add(`${m.string(m.cell(0x06, d, 3))} ${this.signatureOrUnknown(m.cell(0x06, d, 4)) ?? ''}`);
      }
      members.set(this.typeDef(i), own);
    }
    return { ...this.assembly(), members };
  }
}

/** What an assembly references and uses, or null when it is not a readable managed assembly. */
export function readAssembly(buffer: Buffer): DotnetAssembly | null {
  try {
    return new Reader(buffer).assembly();
  } catch {
    return null;
  }
}

/** Same, plus every member it defines (to compare a mod with the assembly it was built against). */
export function readDefinitions(buffer: Buffer): DotnetDefinitions | null {
  try {
    return new Reader(buffer).definitions();
  } catch {
    return null;
  }
}
