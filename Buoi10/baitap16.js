/*Bài tập 16: Viết hàm findPairsWithSum nhận vào một mảng số nguyên arr và một số nguyên sum. Hàm trả về một mảng của các cặp số từ arr sao cho tổng của mỗi cặp bằng sum.
// Sample usage
// print(findPairsWithSum([1, 2, 3, 4, 5], 5)); // [[1, 4], [2, 3]]
*/

function findPairsWithSum(arr, sum) {
    let pairs = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === sum) {
                pairs.push([arr[i], arr[j]]);
            }
        }
    }
    return pairs;
}

console.log(findPairsWithSum([1, 2, 3, 4, 5], 5)); // [[1, 4], [2, 3]]
