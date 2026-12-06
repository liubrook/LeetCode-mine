// 2097. 合法重新排列数对
// 困难
// 相关标签
// premium lock icon
// 相关企业
// 提示
// 给你一个下标从 0 开始的二维整数数组 pairs ，其中 pairs[i] = [starti, endi] 。如果 pairs 的一个重新排列，满足对每一个下标 i （ 1 <= i < pairs.length ）都有 endi-1 == starti ，那么我们就认为这个重新排列是 pairs 的一个 合法重新排列 。

// 请你返回 任意一个 pairs 的合法重新排列。

// 注意：数据保证至少存在一个 pairs 的合法重新排列。

// 示例 1：

// 输入：pairs = [[5,1],[4,5],[11,9],[9,4]]
// 输出：[[11,9],[9,4],[4,5],[5,1]]
// 解释：
// 输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
// end0 = 9 == 9 = start1
// end1 = 4 == 4 = start2
// end2 = 5 == 5 = start3
// 示例 2：

// 输入：pairs = [[1,3],[3,2],[2,1]]
// 输出：[[1,3],[3,2],[2,1]]
// 解释：
// 输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
// end0 = 3 == 3 = start1
// end1 = 2 == 2 = start2
// 重新排列后的数组 [[2,1],[1,3],[3,2]] 和 [[3,2],[2,1],[1,3]] 都是合法的。
// 示例 3：

// 输入：pairs = [[1,2],[1,3],[2,1]]
// 输出：[[1,2],[2,1],[1,3]]
// 解释：
// 输出的是一个合法重新排列，因为每一个 endi-1 都等于 starti 。
// end0 = 2 == 2 = start1
// end1 = 1 == 1 = start2

// 提示：

// 1 <= pairs.length <= 10^5
// pairs[i].length == 2
// 0 <= starti, endi <= 10^9
// starti != endi
// pairs 中不存在一模一样的数对。
// 至少 存在 一个合法的 pairs 重新排列。
/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function (pairs) {
  // 存储图
  const edges = new Map();
  // 存储入度和出度
  const indeg = new Map();
  const outdeg = new Map();

  for (const p of pairs) {
    const x = p[0],
      y = p[1];
    if (!edges.has(x)) {
      edges.set(x, []);
    }
    edges.get(x).push(y);

    indeg.set(y, (indeg.get(y) || 0) + 1);
    outdeg.set(x, (outdeg.get(x) || 0) + 1);
  }

  // 寻找起始节点
  let start = pairs[0][0];
  for (const [x, occ] of outdeg) {
    // 如果有节点出度比入度恰好多 1，那么只有它才能是起始节点
    if (occ === (indeg.get(x) || 0) + 1) {
      start = x;
      break;
    }
  }

  const ans = [];

  // 深度优先搜索（Hierholzer 算法）求解欧拉通路
  const dfs = (u) => {
    const neighbors = edges.get(u) || [];
    while (neighbors.length > 0) {
      const v = neighbors.pop();
      dfs(v);
      ans.push([u, v]);
    }
  };

  dfs(start);

  ans.reverse();
  return ans;
};
