// 1201. 丑数 III
// 中等
// 相关标签
// premium lock icon
// 相关企业
// 提示
// 丑数是可以被 a 或 b 或 c 整除的 正整数 。

// 给你四个整数：n 、a 、b 、c ，请你设计一个算法来找出第 n 个丑数。

// 示例 1：

// 输入：n = 3, a = 2, b = 3, c = 5
// 输出：4
// 解释：丑数序列为 2, 3, 4, 5, 6, 8, 9, 10... 其中第 3 个是 4。
// 示例 2：

// 输入：n = 4, a = 2, b = 3, c = 4
// 输出：6
// 解释：丑数序列为 2, 3, 4, 6, 8, 9, 10, 12... 其中第 4 个是 6。
// 示例 3：

// 输入：n = 5, a = 2, b = 11, c = 13
// 输出：10
// 解释：丑数序列为 2, 4, 6, 8, 10, 11, 12, 13... 其中第 5 个是 10。

// 提示：

// 1 <= n, a, b, c <= 10^9
// 1 <= a * b * c <= 10^18
// 本题结果在 [1, 2 * 10^9] 的范围内
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function (n, a, b, c) {
  // 预处理四个最小公倍数，使得每次计算 f(x) 只需要 O(1) 时间
  const lab = lcm(a, b);
  const lac = lcm(a, c);
  const lbc = lcm(b, c);
  const labc = lcm(lab, c);

  // 二分最小的满足 f(x) >= n 的 x，即为第 n 个丑数
  let lo = 1;
  let hi = 2000000000;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (countUgly(mid, a, b, c, lab, lac, lbc, labc) >= n) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
};

// 容斥原理：计算 [1, x] 中丑数的个数
function countUgly(x, a, b, c, lab, lac, lbc, labc) {
  return (
    Math.floor(x / a) +
    Math.floor(x / b) +
    Math.floor(x / c) -
    Math.floor(x / lab) -
    Math.floor(x / lac) -
    Math.floor(x / lbc) +
    Math.floor(x / labc)
  );
}

// 答案不超过 2 * 10^9，超过该上界的最小公倍数在计数时恒不产生贡献，
// 将其截断为 2 * 10^9 + 1 可以避免超出 Number 的精确表示范围
function lcm(x, y) {
  return Math.min((x / gcd(x, y)) * y, 2000000001);
}

function gcd(x, y) {
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}
