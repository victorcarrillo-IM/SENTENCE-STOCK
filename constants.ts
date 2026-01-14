import { Stock, StockType } from './types';

export const INITIAL_CAPITAL = 10000;

export const STOCKS: Stock[] = [
  {
    id: 1,
    sentence: "We are needing a signature on this contract immediately.",
    type: StockType.BAD,
    explanation: "We don't use Present Continuous with verbs of state/feeling like 'need'.",
    correction: "We need a signature..."
  },
  {
    id: 2,
    sentence: "The team is implementing the new software update this week.",
    type: StockType.GOOD,
    explanation: "Present continuous is perfect for temporary actions happening 'this week'.",
  },
  {
    id: 3,
    sentence: "He is believing that the plan will work.",
    type: StockType.BAD,
    explanation: "'Believe' is a thought/state, not an action. No -ing form.",
    correction: "He believes that the plan will work."
  },
  {
    id: 4,
    sentence: "I'm finalizing the presentation for the board meeting.",
    type: StockType.GOOD,
    explanation: "Correct use of Present Continuous for an action happening around now (this afternoon).",
  },
  {
    id: 5,
    sentence: "Does the new system need more training?",
    type: StockType.GOOD,
    explanation: "Correct Yes/No question structure with 'Does' + Subject + Base Verb.",
  },
  {
    id: 6,
    sentence: "Why you are chatting on a social site right now?",
    type: StockType.BAD,
    explanation: "Incorrect word order. In questions with 'be', we must invert the subject and verb.",
    correction: "Why are you chatting...?"
  },
  {
    id: 7,
    sentence: "Our biggest competitor is launching a new product this quarter.",
    type: StockType.GOOD,
    explanation: "Correct use of Present Continuous for a temporary trend 'this quarter'.",
  },
  {
    id: 8,
    sentence: "The company culture is quite fun, is it?",
    type: StockType.BAD,
    explanation: "Tag Question error. A positive statement needs a negative tag.",
    correction: "The company culture is quite fun, isn't it?"
  },
  {
    id: 9,
    sentence: "We don't have enough budget for this, do we?",
    type: StockType.GOOD,
    explanation: "Correct Tag Question. A negative statement gets a positive tag.",
  },
  {
    id: 10,
    sentence: "When does the client launches the project?",
    type: StockType.BAD,
    explanation: "Double conjugation. When using 'does,' the main verb must be in the base form.",
    correction: "When does the client launch...?"
  },
  {
    id: 11,
    sentence: "We're actively recruiting for two open positions.",
    type: StockType.GOOD,
    explanation: "Correct use of Present Continuous for a current ongoing activity.",
  },
  {
    id: 12,
    sentence: "Are you satisfied with the quality of the report?",
    type: StockType.GOOD,
    explanation: "Correct usage of 'Be' in a Yes/No question (inverted subject and verb).",
  }
];