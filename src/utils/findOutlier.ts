/**
 * Finds the single parity outlier in an array of integers.
 * The array is either entirely comprised of odd integers or entirely comprised of even integers except for a single integer N.
 * * @param numbers - Array of integers (minimum length of 3).
 * @returns The outlier integer N.
 * @throws Error if the array length is less than 3 or no outlier is found.
 */
export function findOutlier(numbers: number[]): number {
    // Guard clause: Ensure the array meets the minimum length requirement
    if (numbers.length < 3) {
        throw new Error("Array must contain at least 3 integers.");
    }

    // Step 1: Determine the majority parity by inspecting the first 3 elements.
    // Note: Math.abs() is required because in JS/TS, the modulo operator (%) 
    // on negative numbers yields a negative result (e.g., -21 % 2 === -1).
    let oddCount = 0;
    for (let i = 0; i < 3; i++) {
        if (Math.abs(numbers[i]!) % 2 === 1) {
            oddCount++;
        }
    }

    // If 1 or fewer of the first 3 numbers are odd, the array is predominantly even.
    const isMajorityEven = oddCount <= 1;

    // Step 2: Iterate through the array to find the outlier.
    // Using an early return for optimal performance (O(N) worst-case time complexity).
    for (const num of numbers) {
        const isEven = Math.abs(num) % 2 === 0;

        if (isMajorityEven && !isEven) {
            return num; // Found the odd outlier in an even array
        }

        if (!isMajorityEven && isEven) {
            return num; // Found the even outlier in an odd array
        }
    }

    // Fallback in case the input array was invalid (e.g., no outlier exists)
    throw new Error("No outlier found in the provided array.");
}