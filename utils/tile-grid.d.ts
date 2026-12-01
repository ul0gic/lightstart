export function measureGrid(width: number, height: number, columns: number, gap: number): {
    unit: number;
    step: number;
    steps: number;
};
export function packTiles<T extends TileSpec>(tiles: T[], columns: number): (T & {
    row: number;
    col: number;
})[];
export function depthOf(placed: Placed[]): number;
export function fitTiles<T extends TileSpec>(tiles: T[], limit: number, columns: number): T[];
export type TileSpec = {
    cols: number;
    steps: number;
    priority: number;
};
export type Placed = TileSpec & {
    row: number;
    col: number;
};
