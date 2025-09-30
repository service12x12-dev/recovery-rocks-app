import type {Opaque, Tagged} from '../Opaque';

export type Integer = Tagged<number, IntegerTag>;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const INTEGER_TAG: unique symbol;
export type IntegerTag = typeof INTEGER_TAG;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const SCALAR_TAG: unique symbol;
export type ScalarTag = typeof SCALAR_TAG;

export type Unsigned = Opaque<number, true, UnsignedTag>;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const UNSIGNED_TAG: unique symbol;
export type UnsignedTag = typeof UNSIGNED_TAG;
