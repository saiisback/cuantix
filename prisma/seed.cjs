const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create a test
  const test = await prisma.test.create({
    data: {
      title: 'JavaScript Fundamentals Test',
      description: 'A comprehensive test covering JavaScript basics, ES6 features, and common programming patterns.',
      duration: 60, // 60 minutes
      isActive: true,
    },
  })

  console.log('✅ Created test:', test.title)

  // Create questions for the test
  const questions = [
    {
      title: 'What is the output of the following code?',
      description: `\`\`\`javascript
console.log(typeof null);
\`\`\`

What will be printed to the console?`,
      difficulty: 'EASY',
      timeLimit: 2, // 2 minutes
      order: 1,
      testCases: [
        {
          input: 'console.log(typeof null);',
          expectedOutput: 'object',
          isHidden: false,
        },
      ],
    },
    {
      title: 'Array Methods - Filter and Map',
      description: `Given an array of numbers, write a function that:
1. Filters out all even numbers
2. Multiplies the remaining odd numbers by 2
3. Returns the new array

Example:
Input: [1, 2, 3, 4, 5, 6]
Output: [2, 6, 10]`,
      difficulty: 'MEDIUM',
      timeLimit: 5,
      order: 2,
      testCases: [
        {
          input: '[1, 2, 3, 4, 5, 6]',
          expectedOutput: '[2, 6, 10]',
          isHidden: false,
        },
        {
          input: '[2, 4, 6, 8]',
          expectedOutput: '[]',
          isHidden: false,
        },
        {
          input: '[1, 3, 5, 7]',
          expectedOutput: '[2, 6, 10, 14]',
          isHidden: false,
        },
        {
          input: '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]',
          expectedOutput: '[2, 6, 10, 14, 18]',
          isHidden: true,
        },
      ],
    },
    {
      title: 'Promise and Async/Await',
      description: `Write an async function that:
1. Takes an array of URLs
2. Fetches data from each URL (simulate with setTimeout)
3. Returns an array of results
4. Handles errors gracefully

The function should be called \`fetchMultipleUrls\` and should return a Promise that resolves to an array of results.`,
      difficulty: 'HARD',
      timeLimit: 8,
      order: 3,
      testCases: [
        {
          input: '["url1", "url2", "url3"]',
          expectedOutput: 'Array of results',
          isHidden: false,
        },
      ],
    },
    {
      title: 'Closure and Scope',
      description: `What will be the output of the following code?

\`\`\`javascript
function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1());
console.log(counter1());
console.log(counter2());
console.log(counter1());
\`\`\``,
      difficulty: 'MEDIUM',
      timeLimit: 3,
      order: 4,
      testCases: [
        {
          input: 'Closure example code',
          expectedOutput: '1\n2\n1\n3',
          isHidden: false,
        },
      ],
    },
    {
      title: 'Object Destructuring and Spread',
      description: `Given the following object:
\`\`\`javascript
const user = {
  name: 'John',
  age: 30,
  email: 'john@example.com',
  address: {
    city: 'New York',
    country: 'USA'
  }
};
\`\`\`

Write a function that uses destructuring to extract the name, age, and city, then returns a new object with those properties plus a new property \`isActive: true\`.`,
      difficulty: 'EASY',
      timeLimit: 4,
      order: 5,
      testCases: [
        {
          input: 'user object with nested address',
          expectedOutput: '{ name: "John", age: 30, city: "New York", isActive: true }',
          isHidden: false,
        },
      ],
    },
    {
      title: 'Array Reduce Function',
      description: `Write a function that uses the reduce method to:
1. Calculate the sum of all numbers in an array
2. Also count how many numbers are greater than 10
3. Return an object with both sum and count

Function name: \`analyzeNumbers\``,
      difficulty: 'MEDIUM',
      timeLimit: 6,
      order: 6,
      testCases: [
        {
          input: '[5, 12, 3, 15, 8, 20]',
          expectedOutput: '{ sum: 63, count: 3 }',
          isHidden: false,
        },
        {
          input: '[1, 2, 3, 4, 5]',
          expectedOutput: '{ sum: 15, count: 0 }',
          isHidden: false,
        },
        {
          input: '[11, 12, 13, 14, 15]',
          expectedOutput: '{ sum: 65, count: 5 }',
          isHidden: true,
        },
      ],
    },
  ]

  // Create questions and their test cases
  for (const questionData of questions) {
    const { testCases, ...questionFields } = questionData
    
    const question = await prisma.question.create({
      data: {
        ...questionFields,
        testId: test.id,
        testCases: {
          create: testCases.map(tc => ({
            input: tc.input,
            expectedOutput: tc.expectedOutput,
            isHidden: tc.isHidden,
          })),
        },
      },
    })

    console.log(`✅ Created question: ${question.title}`)
  }

  // Create another test for variety
  const test2 = await prisma.test.create({
    data: {
      title: 'React and Frontend Test',
      description: 'Test covering React concepts, hooks, and frontend development patterns.',
      duration: 45,
      isActive: true,
    },
  })

  const reactQuestions = [
    {
      title: 'React Hooks - useState',
      description: `Write a React component that:
1. Uses useState to manage a counter
2. Has buttons to increment and decrement
3. Displays the current count
4. Resets the counter to 0

Component name: \`Counter\``,
      difficulty: 'EASY',
      timeLimit: 5,
      order: 1,
      testCases: [
        {
          input: 'Counter component with useState',
          expectedOutput: 'Functional component with counter state',
          isHidden: false,
        },
      ],
    },
    {
      title: 'React useEffect Hook',
      description: `Create a component that:
1. Fetches data from an API on mount
2. Shows loading state while fetching
3. Displays the data when loaded
4. Handles errors appropriately

Use useEffect and useState hooks.`,
      difficulty: 'MEDIUM',
      timeLimit: 8,
      order: 2,
      testCases: [
        {
          input: 'Component with useEffect for data fetching',
          expectedOutput: 'Component with loading, data, and error states',
          isHidden: false,
        },
      ],
    },
  ]

  for (const questionData of reactQuestions) {
    const { testCases, ...questionFields } = questionData
    
    const question = await prisma.question.create({
      data: {
        ...questionFields,
        testId: test2.id,
        testCases: {
          create: testCases.map(tc => ({
            input: tc.input,
            expectedOutput: tc.expectedOutput,
            isHidden: tc.isHidden,
          })),
        },
      },
    })

    console.log(`✅ Created React question: ${question.title}`)
  }

  console.log('🎉 Database seeding completed successfully!')
  console.log(`📊 Created ${questions.length + reactQuestions.length} questions across 2 tests`)
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
