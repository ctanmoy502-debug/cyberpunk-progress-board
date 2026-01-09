export interface Question {
  id: number;
  title: string;
  links: {
    gfg?: string;
  };
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const questions: Question[] = [
  { id: 0, title: "Reverse the array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 1, title: "Find the maximum and minimum element in an array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 2, title: 'Find the "Kth" max and min element of an array', links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 3, title: "Given an array which consists of only 0, 1 and 2. Sort the array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 4, title: "Given an array which consists of only 0, 1 and 2. Sort the array with sorting algo", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 5, title: "Move all the negative elements to one side of the array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 6, title: "Find the Union and Intersection of the two sorted arrays", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 7, title: "Write a program to cyclically rotate an array by one", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 8, title: "Find Largest sum contiguous Subarray (Kadane's Algorithm)", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 9, title: "Minimize the maximum difference between heights", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 10, title: "Minimum number of jumps to reach the end of array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 11, title: "Find duplicate in an array of N+1 integers", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 12, title: "Merge two sorted arrays without using extra space", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 13, title: "Count Inversions in an array (Merge Sort)", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 14, title: "Best time to buy and sell stock", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 15, title: "Count pairs with given sum", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 16, title: "Find common elements in 3 sorted arrays", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 17, title: "Rearrange the array in alternating positive and negative items", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 18, title: "Find if there is any subarray with sum equal to 0", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 19, title: "Find factorial of a large number", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 20, title: "Find maximum product subarray", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 21, title: "Find longest consecutive subsequence", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 22, title: "Given an array of size n and a number k, find all elements that appear more than n/k times", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 23, title: "Maximum profit by buying and selling a share at most twice", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 24, title: "Find whether an array is a subset of another array", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 25, title: "Find the triplet that sum to a given value", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 26, title: "Trapping rain water problem", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 27, title: "Chocolate distribution problem", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 28, title: "Smallest subarray with sum greater than a given value", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 29, title: "Three way partitioning of an array around a given value", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 30, title: "Minimum swaps required to bring elements together", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 31, title: "Minimum no. of operations required to make an array palindrome", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" },
  { id: 32, title: "Median of 2 sorted arrays of equal size", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 33, title: "Median of 2 sorted arrays of different size", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Hard" },
  { id: 34, title: "Find the row with maximum number of 1s", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Easy" },
  { id: 35, title: "Print elements in sorted order using row-column wise sorted matrix", links: { gfg: "https://www.geeksforgeeks.org/" }, difficulty: "Medium" }
];

// Database-ready note schema
export interface Note {
  content: string;
  lastUpdated: string; // ISO string for database compatibility
}

export interface UserProgress {
  solved: number[];
  starred: number[];
  notes: Record<number, Note>; // questionId -> Note mapping
}

export const initialProgress: UserProgress = {
  solved: [],
  starred: [],
  notes: {}
};