export interface Question {
  id: number;
  title: string;
  links: {
    leetcode?: string;
    codingninjas?: string;
    gfg?: string;
  };
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const questions: Question[] = [
  {
    id: 0,
    title: "Reverse the array",
    links: {
      leetcode: "https://leetcode.com/problems/reverse-array/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 1,
    title: "Find the maximum and minimum element in an array",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-minimum/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 2,
    title: 'Find the "Kth" max and min element of an array',
    links: {
      leetcode: "https://leetcode.com/problems/kth-largest-element/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 3,
    title: "Given an array which consists of only 0, 1 and 2. Sort the array",
    links: {
      leetcode: "https://leetcode.com/problems/sort-colors/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 4,
    title: "Given an array which consists of only 0, 1 and 2. Sort the array with sorting algo",
    links: {
      leetcode: "https://leetcode.com/problems/sort-colors/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 5,
    title: "Move all the negative elements to one side of the array",
    links: {
      leetcode: "https://leetcode.com/problems/move-negatives/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 6,
    title: "Find the Union and Intersection of the two sorted arrays",
    links: {
      leetcode: "https://leetcode.com/problems/intersection-of-two-arrays/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 7,
    title: "Write a program to cyclically rotate an array by one",
    links: {
      leetcode: "https://leetcode.com/problems/rotate-array/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 8,
    title: "Find Largest sum contiguous Subarray (Kadane's Algorithm)",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-subarray/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 9,
    title: "Minimize the maximum difference between heights",
    links: {
      leetcode: "https://leetcode.com/problems/minimize-max-distance/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 10,
    title: "Minimum number of jumps to reach the end of array",
    links: {
      leetcode: "https://leetcode.com/problems/jump-game-ii/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 11,
    title: "Find duplicate in an array of N+1 integers",
    links: {
      leetcode: "https://leetcode.com/problems/find-the-duplicate-number/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 12,
    title: "Merge two sorted arrays without using extra space",
    links: {
      leetcode: "https://leetcode.com/problems/merge-sorted-array/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 13,
    title: "Count Inversions in an array (Merge Sort)",
    links: {
      leetcode: "https://leetcode.com/problems/count-inversions/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 14,
    title: "Best time to buy and sell stock",
    links: {
      leetcode: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 15,
    title: "Count pairs with given sum",
    links: {
      leetcode: "https://leetcode.com/problems/two-sum/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 16,
    title: "Find common elements in 3 sorted arrays",
    links: {
      leetcode: "https://leetcode.com/problems/common-elements/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 17,
    title: "Rearrange the array in alternating positive and negative items",
    links: {
      leetcode: "https://leetcode.com/problems/rearrange-array/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 18,
    title: "Find if there is any subarray with sum equal to 0",
    links: {
      leetcode: "https://leetcode.com/problems/subarray-sum-equals-k/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 19,
    title: "Find factorial of a large number",
    links: {
      leetcode: "https://leetcode.com/problems/factorial/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 20,
    title: "Find maximum product subarray",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-product-subarray/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 21,
    title: "Find longest consecutive subsequence",
    links: {
      leetcode: "https://leetcode.com/problems/longest-consecutive-sequence/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 22,
    title: "Given an array of size n and a number k, find all elements that appear more than n/k times",
    links: {
      leetcode: "https://leetcode.com/problems/majority-element-ii/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 23,
    title: "Maximum profit by buying and selling a share at most twice",
    links: {
      leetcode: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 24,
    title: "Find whether an array is a subset of another array",
    links: {
      leetcode: "https://leetcode.com/problems/is-subsequence/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 25,
    title: "Find the triplet that sum to a given value",
    links: {
      leetcode: "https://leetcode.com/problems/3sum/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 26,
    title: "Trapping rain water problem",
    links: {
      leetcode: "https://leetcode.com/problems/trapping-rain-water/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 27,
    title: "Chocolate distribution problem",
    links: {
      leetcode: "https://leetcode.com/problems/chocolate-distribution/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 28,
    title: "Smallest subarray with sum greater than a given value",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-size-subarray-sum/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 29,
    title: "Three way partitioning of an array around a given value",
    links: {
      leetcode: "https://leetcode.com/problems/sort-colors/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 30,
    title: "Minimum swaps required to bring elements together",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-swaps/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 31,
    title: "Minimum no. of operations required to make an array palindrome",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-operations-palindrome/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  },
  {
    id: 32,
    title: "Median of 2 sorted arrays of equal size",
    links: {
      leetcode: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 33,
    title: "Median of 2 sorted arrays of different size",
    links: {
      leetcode: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Hard"
  },
  {
    id: 34,
    title: "Find the row with maximum number of 1s",
    links: {
      leetcode: "https://leetcode.com/problems/row-with-max-ones/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Easy"
  },
  {
    id: 35,
    title: "Print elements in sorted order using row-column wise sorted matrix",
    links: {
      leetcode: "https://leetcode.com/problems/kth-smallest-element-sorted-matrix/",
      codingninjas: "https://www.codingninjas.com/",
      gfg: "https://www.geeksforgeeks.org/"
    },
    difficulty: "Medium"
  }
];

export interface UserProgress {
  solved: number[];
  starred: number[];
  bookmarked: number[];
}

export const initialProgress: UserProgress = {
  solved: [],
  starred: [],
  bookmarked: []
};
