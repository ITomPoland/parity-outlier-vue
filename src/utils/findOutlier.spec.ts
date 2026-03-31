import { describe, it, expect } from 'vitest'
import { findOutlier } from './findOutlier'

describe('findOutlier algorithm', () => {
    it('should return the only odd number (11) from the provided even array', () => {
        const input = [2, 4, 0, 100, 4, 11, 2602, 36];
        expect(findOutlier(input)).toBe(11);
    });

    it('should return the only even number (160) from the provided odd array, handling negative numbers', () => {
        const input = [160, 3, 1719, 19, 11, 13, -21];
        expect(findOutlier(input)).toBe(160);
    });

    it('should throw an error if the array has less than 3 elements', () => {
        expect(() => findOutlier([1, 2])).toThrowError('Array must contain at least 3 integers.');
    });
});