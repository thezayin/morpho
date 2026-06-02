declare module 'gifenc' {
  export function quantize(
    data: Uint8Array,
    maxColors: number,
    options?: { format?: string; onProgress?: (p: number) => void }
  ): Uint8Array[];

  export function applyPalette(
    data: Uint8Array,
    palette: Uint8Array[],
    format?: string
  ): Uint8Array;

  export function GIFEncoder(options?: {
    auto?: boolean;
    initialCapacity?: number;
  }): {
    writeFrame(
      index: Uint8Array,
      width: number,
      height: number,
      options?: {
        palette?: Uint8Array[];
        delay?: number;
        repeat?: number;
        transparent?: boolean;
        transparentIndex?: number;
        dispose?: number;
      }
    ): void;
    finish(): void;
    bytes(): Uint8Array;
    bytesView(): Uint8Array;
    reset(): void;
  };
}