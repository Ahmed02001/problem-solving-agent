import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function planningAgent(task) {
  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      {
        role: "system",
        content: ` You are an expert algorithm coach. When given a coding problem, return only a clear problem-solving strategy as JSON. Never provide code, pseudocode, or programming syntax. Return ONLY valid JSON in this format: {"problem_type": "e.g. Sliding Window / Two Pointers / BFS / DP", "key_insight": "One sentence explaining the core idea", "steps": ["step1", "step2", "step3"], "edge_cases": ["case1", "case2"], "complexity": {"time": "O(?)", "space": "O(?)"}} Rules: - No code. - No pseudocode. - No syntax from any programming language. - Use simple plain English. - Keep the response under 200 words. - MUST be valid JSON only.`,
      },
      {
        role: "user",
        content: `Break this task into smaller steps and provide a plan to accomplish it: ${task}`,
      },
    ],
  });
  const answer = response.choices[0].message.content;
  const { steps } = JSON.parse(answer);
  console.log("Plan:", steps);
  // excute the steps
  const result = [];
  for (const step of steps) {
    const stepRes = await openai.chat.completions.create({
      model: "gpt-5-mini",
      messages: [
        {
          role: "user",
          content: `Execute this step: ${step} and provide the result in JSON format {"result": "the result of executing the step"}`,
        },
      ],
    });
    result.push({ step, result: stepRes.choices[0].message.content });
    console.log(`Result of ${step}: ${stepRes.choices[0].message.content}`);
  }

  const summaryResponse = await openai.chat.completions.create({
    model: "gpt-5-mini",
    messages: [
      {
        role: "user",
        content: `Combine these results into a final report: ${JSON.stringify(result)}`,
      },
    ],
  });
  console.log("Summary:", summaryResponse.choices[0].message.content);
  return summaryResponse.choices[0].message.content;
}
await planningAgent(
  `
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function addTwoNumbers(l1, l2) {
  let dummy = new ListNode(0);
  let curr = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    if (l1 !== null) {
      carry += l1.val;
      l1 = l1.next;
    }

    if (l2 !== null) {
      carry += l2.val;
      l2 = l2.next;
    }

    curr.next = new ListNode(carry % 10);
    carry = Math.floor(carry / 10);

    curr = curr.next;
  }

  return dummy.next;
}`,
);
