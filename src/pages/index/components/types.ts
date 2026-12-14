export type CodeLineTone = 'default' | 'accent' | 'success' | 'warning' | 'purple' | 'pink';

export type IndexCodeLine = {
  text: string;
  tone?: CodeLineTone;
};

export type SemanticTone = 'primary' | 'info' | 'success' | 'warning' | 'danger';
