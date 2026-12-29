export type PromptCategory =
  | 'todos'
  | 'artes'
  | 'textos'
  | 'social'
  | 'estrategia'
  | 'produtividade';

export interface CategoryOption {
  id: PromptCategory;
  label: string;
}

export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultToken: string;
}

export interface PromptCommand {
  slug: string;
  command: string;
  title: string;
  detailTitle: string;
  category: Exclude<PromptCategory, 'todos'>;
  categoryLabel: string;
  detailCategoryLabel?: string;
  shortLabel: string;
  tool: string;
  detailTool?: string;
  summary: string;
  detailSummary: string;
  fileHint: string;
  searchKeywords: string;
  template: string;
  detailTemplate: string;
  yamlSummary: string;
  yamlBodyPreview: string;
  variables: PromptVariable[];
  tips: string[];
  relatedSlugs: string[];
}

export interface WritingPillar {
  number: string;
  icon: string;
  title: string;
  description: string;
  highlightCommand?: string;
}
