export type learning = {
  title: string;
  description: string;
};

export type codePage = {
  nr: string;
  title: string;
  path: string;
  short_description: string;
  created_at: string;
  updated_at: string;
  description: string;
  instruction: string;
  code_note: string;
  learnings: learning[];
};
