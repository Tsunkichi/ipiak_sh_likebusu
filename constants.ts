import { Lesson } from './types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 1,
    fullSentence: "Penker pujamek?",
    sentenceWithBlank: "______ pujamek?",
    options: ["penker", "nekasa"],
    correctAnswer: "penker",
  },
  {
    id: 2,
    fullSentence: "Wiña pachinkian.",
    sentenceWithBlank: "______ pachinkian.",
    options: ["nekasa", "wiña"],
    correctAnswer: "wiña",
  },
  {
    id: 3,
    fullSentence: "Ame warí tame?",
    sentenceWithBlank: "Ame ______ tame?",
    options: ["warí", "pujamek"],
    correctAnswer: "warí",
  },
  {
    id: 4,
    fullSentence: "Yumi yutai.",
    sentenceWithBlank: "Yumi ______.",
    options: ["pachinkian", "yutai"],
    correctAnswer: "yutai",
  }
];