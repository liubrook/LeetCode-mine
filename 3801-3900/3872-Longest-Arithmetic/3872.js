// 3872. 替换最多一个元素后的最长等差子数组
// 中等
// 相关标签
// premium lock icon
// 相关企业
// 提示
// 给你一个整数数组 nums。

// 如果子数组中相邻元素的差值是一个常数，那么这个子数组被称为 等差子数组。

// 你可以将 nums 中的 最多 一个元素替换为任意一个 整数。然后，从 nums 中选择一个等差子数组。

// 返回一个整数，该整数表示你可以选择的 最长 等差子数组的长度。

// 子数组 是数组中一段连续的元素序列。

// 示例 1：

// 输入： nums = [9,7,5,10,1]

// 输出： 5

// 解释：

// 将 nums[3] = 10 替换为 3，数组变为 [9, 7, 5, 3, 1]。
// 选择子数组 [9, 7, 5, 3, 1]，它是等差数组，相邻元素的公差为 -2。
// 示例 2：

// 输入： nums = [1,2,6,7]

// 输出： 3

// 解释：

// 将 nums[0] = 1 替换为 -2，数组变为 [-2, 2, 6, 7]。
// 选择子数组 [-2, 2, 6, 7]，它是等差数组，相邻元素的公差为 4。

// 提示：

// 4 <= nums.length <= 10^5
// 1 <= nums[i] <= 10^5
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;

  // pre[i]：以 nums[i] 结尾的最长等差子数组
  // 分别记录长度和公差
  const pre = Array.from({ length: n }, () => [1, 0]);

  let ans = 1;

  for (let i = 1; i < n; i++) {
    const d = nums[i] - nums[i - 1];

    if (pre[i - 1][1] === d) {
      pre[i] = [pre[i - 1][0] + 1, d];
    } else {
      pre[i] = [2, d];
    }

    ans = Math.max(ans, pre[i][0]);
  }

  // 整个数组已经是等差子数组
  if (ans === n) {
    return n;
  }

  // 修改最长等差子数组相邻的一个元素，
  // 一定可以使其长度增加 1
  ans++;

  // suf[i]：以 nums[i] 开始的最长等差子数组
  const suf = Array.from({ length: n }, () => [1, 0]);

  for (let i = n - 2; i >= 0; i--) {
    const d = nums[i + 1] - nums[i];

    if (suf[i + 1][1] === d) {
      suf[i] = [suf[i + 1][0] + 1, d];
    } else {
      suf[i] = [2, d];
    }
  }

  // 枚举被修改的元素
  for (let i = 1; i < n - 1; i++) {
    const d = nums[i + 1] - nums[i - 1];

    // 修改后的元素必须是整数
    if (d % 2 !== 0) {
      continue;
    }

    const diff = d / 2;

    // 情况一：向左侧等差子数组末尾增加两个元素
    if (pre[i - 1][1] === diff) {
      ans = Math.max(ans, pre[i - 1][0] + 2);
    }

    // 情况二：向右侧等差子数组开头增加两个元素
    if (suf[i + 1][1] === diff) {
      ans = Math.max(ans, suf[i + 1][0] + 2);
    }

    // 情况三：连接左右两个等差子数组
    if (pre[i - 1][1] === diff && suf[i + 1][1] === diff) {
      ans = Math.max(ans, pre[i - 1][0] + suf[i + 1][0] + 1);
    }
  }

  return ans;
};
