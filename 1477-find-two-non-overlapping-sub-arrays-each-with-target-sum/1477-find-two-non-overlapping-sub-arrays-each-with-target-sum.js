/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var minSumOfLengths = function(arr, target) {
    const n = arr.length;

    // dp[i] = minimum length of a valid subarray
    // using indices from 0 to i - 1
    const dp = new Array(n + 1).fill(Infinity);

    let left = 0;
    let sum = 0;
    let answer = Infinity;

    for (let right = 0; right < n; right++) {
        sum += arr[right];

        // Shrink window if sum becomes greater than target
        while (sum > target) {
            sum -= arr[left];
            left++;
        }

        // Found a subarray with sum = target
        if (sum === target) {
            const currentLength = right - left + 1;

            // Check for a previous non-overlapping subarray
            if (dp[left] !== Infinity) {
                answer = Math.min(
                    answer,
                    dp[left] + currentLength
                );
            }

            // Store the minimum valid subarray length
            // ending at or before current position
            dp[right + 1] = Math.min(
                dp[right],
                currentLength
            );
        } else {
            dp[right + 1] = dp[right];
        }
    }

    return answer === Infinity ? -1 : answer;
};