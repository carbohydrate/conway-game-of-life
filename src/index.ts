export const conwayGameOfLife = (input: number[][]): number[][] => {
    const grid = input.map((row, i) => {
        const newRow = row.map((cellValue, j) => {
            const liveNeighbors = calcNeighbors(input, i, j);

            // alive cell
            if (cellValue === 1) {
                if (liveNeighbors === 2 || liveNeighbors === 3) {
                    return 1;
                }

                return 0;
            }

            // dead cell
            return liveNeighbors === 3 ? 1 : 0;
        });

        return newRow;
    });

    return grid;
};

const calcNeighbors = (input: number[][], i: number, j: number) => {
    // row before
    // row it's in
    // row after
    const rowBefore = input[i - 1] ?? [];
    const curRow = input[i] ?? [];
    const nextRow = input[i + 1] ?? [];

    const rowBefore1Cell = rowBefore[j - 1] ?? 0;
    const rowBefore2Cell = rowBefore[j] ?? 0;
    const rowBefore3Cell = rowBefore[j + 1] ?? 0;

    const curRow1Cell = curRow[j - 1] ?? 0;
    // const rowBefore2Cell = rowBefore[j]; // this is the current cell
    const curRow3Cell = curRow[j + 1] ?? 0;

    const nextRow1Cell = nextRow[j - 1] ?? 0;
    const nextRow2Cell = nextRow[j] ?? 0;
    const nextRow3Cell = nextRow[j + 1] ?? 0;

    const liveNeighbors = rowBefore1Cell + rowBefore2Cell + rowBefore3Cell + curRow1Cell + curRow3Cell + nextRow1Cell + nextRow2Cell + nextRow3Cell;

    return liveNeighbors;
}
