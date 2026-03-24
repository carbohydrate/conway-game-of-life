import { conwayGameOfLife } from './index';

describe('conwayGameOfLife', () => {
    it('Any live cell with fewer than two live neighbours dies, as if by underpopulation', () => {
        const input = [
            [0, 0, 0],
            [0, 1, 0],
            [0, 0, 0],
        ];
        const output = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0],
        ];

        expect(conwayGameOfLife(input)).toStrictEqual(output);
    });

    it('Any live cell with two or three live neighbours lives on to the next generation.', () => {
        const input = [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
        ];
        const output = [
            [0, 0, 0],
            [0, 1, 0],
            [0, 0, 0],
        ];

        expect(conwayGameOfLife(input)).toStrictEqual(output);
    });

    it('Any live cell with more than three live neighbours dies, as if by overpopulation.', () => {
        const input = [
            [1, 1, 1],
            [1, 1, 1],
            [1, 1, 1],
        ];
        const output = [
            [1, 0, 1],
            [0, 0, 0],
            [1, 0, 1],
        ];

        expect(conwayGameOfLife(input)).toStrictEqual(output);
    });

    it('Any dead cell with exactly three live neighbours becomes a live cell, as if by reproduction.', () => {
        const input = [
            [0, 1, 1],
            [1, 1, 1],
            [1, 1, 1],
        ];
        const output = [
            [1, 0, 1],
            [0, 0, 0],
            [1, 0, 1],
        ];

        expect(conwayGameOfLife(input)).toStrictEqual(output);
    });

    it('A 4x4 grid with blocks in upper left and bottom right, the two inner most cells of the block become dead', () => {
        const input = [
            [1, 1, 0, 0],
            [1, 1, 0, 0],
            [0, 0, 1, 1],
            [0, 0, 1, 1],
        ];
        const output = [
            [1, 1, 0, 0],
            [1, 0, 0, 0],
            [0, 0, 0, 1],
            [0, 0, 1, 1],
        ];

        expect(conwayGameOfLife(input)).toStrictEqual(output);
    });

    // taken from the wiki simulation
    it('should test over 5 generations', () => {
        const gen0 = [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 0, 1, 0, 0, 0],
            [0, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
        ];
        const gen5 = [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 0],
            [0, 1, 0, 0, 1, 0],
            [1, 0, 0, 0, 1, 0],
            [0, 1, 0, 1, 0, 0],
            [0, 0, 1, 0, 0, 0],
        ];

        const gen1 = conwayGameOfLife(gen0);
        const gen2 = conwayGameOfLife(gen1);
        const gen3 = conwayGameOfLife(gen2);
        const gen4 = conwayGameOfLife(gen3);

        expect(conwayGameOfLife(gen4)).toStrictEqual(gen5);
    });
});
