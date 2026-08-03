export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface MultipleChoiceQuestion {
  type?: 'multiple_choice';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface FillBlankQuestion {
  type: 'fill_blank';
  question: string;
  blanks: string[];
  explanation: string;
}

export interface CodePredictQuestion {
  type: 'code_predict';
  question: string;
  code: string;
  language?: string;
  expected: string;
  explanation: string;
}

export interface DebugQuestion {
  type: 'debug';
  question: string;
  code: string;
  language?: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type QuizQuestion = MultipleChoiceQuestion | FillBlankQuestion | CodePredictQuestion | DebugQuestion;

export interface LessonSection {
  type: 'text' | 'code' | 'tip' | 'warning' | 'keypoints';
  /** Body text. Not used by 'keypoints' sections, which render `items` instead. */
  content?: string;
  language?: string;
  title?: string;
  items?: string[];
}

export interface TestCase {
  input: unknown[];
  expected: unknown;
  label?: string;
  /** For exercises returning a function (closures): call the returned function with these args and compare THAT result. */
  thenCall?: unknown[];
}

export interface LessonExercise {
  id: string;
  title: string;
  description: string;
  type: 'coding' | 'project';
  starterCode?: string;
  solution?: string;
  testCases?: TestCase[];
  hints: string[];
  projectSteps?: string[];
  /** Name of the function the tests should call. Needed when the code defines several functions or a class + driver. */
  entryFn?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  sections: LessonSection[];
  exercises: LessonExercise[];
  quiz: QuizQuestion[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  textColor: string;
  borderColor: string;
  lessons: Lesson[];
  difficulty: Difficulty;
  tags: string[];
}

export interface Challenge {
  id: string;
  title: string;
  difficulty: ChallengeDifficulty;
  categories: string[];
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  starterCode: string;
  solution: string;
  testCases: TestCase[];
  hints: string[];
  approach: string;
}

export interface Resource {
  title: string;
  url: string;
  type: 'Article' | 'Video' | 'Course' | 'Tool' | 'Book' | 'Practice';
  description: string;
  free: boolean;
}

export interface ResourceCategory {
  topic: string;
  icon: string;
  color: string;
  resources: Resource[];
}

export interface Project {
  id: string;
  topicId: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
  description: string;
  about: string;
  skills: string[];
  requirements: string[];
  steps: { title: string; details: string }[];
  hints: string[];
  stretch?: string[];
}

export interface UserProgress {
  completedLessons: string[];
  solvedChallenges: string[];
  solvedExercises: string[];
  completedProjects: string[];
  quizScores: Record<string, number>;
  xp: number;
  streak: number;
  lastVisit: string;
}
