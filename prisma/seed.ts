import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample tests
  const jsTest = await prisma.test.create({
    data: {
      title: 'JavaScript Fundamentals Test',
      description: 'Test your knowledge of JavaScript basics and problem-solving skills',
      duration: 60, // 60 minutes
      isActive: true,
    },
  });

  const dsaTest = await prisma.test.create({
    data: {
      title: 'Data Structures & Algorithms',
      description: 'Advanced problem solving with data structures and algorithms',
      duration: 90, // 90 minutes
      isActive: true,
    },
  });

  // Create sample questions for JS test
  const twoSumQuestion = await prisma.question.create({
    data: {
      title: 'Two Sum',
      description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [3,3], target = 6
Output: [0,1]
\`\`\`

**Constraints:**
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Only one valid answer exists.

**Function Signature:**
\`\`\`javascript
function twoSum(nums, target) {
    // Your code here
}
\`\`\``,
      difficulty: 'EASY',
      timeLimit: 30,
      testId: jsTest.id,
      order: 1,
    },
  });

  // Create test cases for Two Sum
  await prisma.testCase.createMany({
    data: [
      {
        questionId: twoSumQuestion.id,
        input: '[2,7,11,15], 9',
        expectedOutput: '[0,1]',
        isHidden: false,
      },
      {
        questionId: twoSumQuestion.id,
        input: '[3,2,4], 6',
        expectedOutput: '[1,2]',
        isHidden: false,
      },
      {
        questionId: twoSumQuestion.id,
        input: '[3,3], 6',
        expectedOutput: '[0,1]',
        isHidden: false,
      },
      {
        questionId: twoSumQuestion.id,
        input: '[1,2,3,4,5], 9',
        expectedOutput: '[3,4]',
        isHidden: true,
      },
    ],
  });

  const reverseStringQuestion = await prisma.question.create({
    data: {
      title: 'Reverse String',
      description: `Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.

**Example 1:**
\`\`\`
Input: s = ["h","e","l","l","o"]
Output: ["o","l","l","e","h"]
\`\`\`

**Example 2:**
\`\`\`
Input: s = ["H","a","n","n","a","h"]
Output: ["h","a","n","n","a","H"]
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- s[i] is a printable ascii character.

**Function Signature:**
\`\`\`javascript
function reverseString(s) {
    // Your code here
}
\`\`\``,
      difficulty: 'EASY',
      timeLimit: 20,
      testId: jsTest.id,
      order: 2,
    },
  });

  // Create test cases for Reverse String
  await prisma.testCase.createMany({
    data: [
      {
        questionId: reverseStringQuestion.id,
        input: '["h","e","l","l","o"]',
        expectedOutput: '["o","l","l","e","h"]',
        isHidden: false,
      },
      {
        questionId: reverseStringQuestion.id,
        input: '["H","a","n","n","a","h"]',
        expectedOutput: '["h","a","n","n","a","H"]',
        isHidden: false,
      },
      {
        questionId: reverseStringQuestion.id,
        input: '["A"]',
        expectedOutput: '["A"]',
        isHidden: true,
      },
    ],
  });

  // Create questions for DSA test
  const validParenthesesQuestion = await prisma.question.create({
    data: {
      title: 'Valid Parentheses',
      description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

**Example 1:**
\`\`\`
Input: s = "()"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "()[]{}"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(]"
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^4
- s consists of parentheses only '()[]{}'.

**Function Signature:**
\`\`\`javascript
function isValid(s) {
    // Your code here
}
\`\`\``,
      difficulty: 'MEDIUM',
      timeLimit: 25,
      testId: dsaTest.id,
      order: 1,
    },
  });

  // Create test cases for Valid Parentheses
  await prisma.testCase.createMany({
    data: [
      {
        questionId: validParenthesesQuestion.id,
        input: '"()"',
        expectedOutput: 'true',
        isHidden: false,
      },
      {
        questionId: validParenthesesQuestion.id,
        input: '"()[]{}"',
        expectedOutput: 'true',
        isHidden: false,
      },
      {
        questionId: validParenthesesQuestion.id,
        input: '"(]"',
        expectedOutput: 'false',
        isHidden: false,
      },
      {
        questionId: validParenthesesQuestion.id,
        input: '"([)]"',
        expectedOutput: 'false',
        isHidden: true,
      },
    ],
  });

  // Create a sample user (if not exists)
  await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'john.doe@example.com',
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`Created ${await prisma.test.count()} tests`);
  console.log(`Created ${await prisma.question.count()} questions`);
  console.log(`Created ${await prisma.testCase.count()} test cases`);
  console.log(`Created ${await prisma.user.count()} users`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
