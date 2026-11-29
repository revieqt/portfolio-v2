export type TextMark = {
  type: "bold" | "italic" | "code";
  text: string;
};

export type BlogText = string | TextMark[];

export type BlogBlock =
  | {
      type: "h1" | "h2" | "h3" | "text";
      text: BlogText;
    }
  | {
      type: "link";
      text: string;
      url: string;
      external?: boolean;
    }
  | {
      type: "list";
      style?: "ordered" | "unordered";
      items: BlogText[];
    }
  | {
      type: "image";
      url: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "note";
      title?: string;
      text: BlogText;
      variant?: "info" | "success" | "warning" | "danger";
    }
  | {
      type: "code";
      language?: string;
      code: string;
      title?: string;
    }
  | {
      type: "quote";
      text: BlogText;
      author?: string;
      source?: string;
    }
  | {
      type: "divider";
    }
  | {
      type: "video";
      url: string;
      title?: string;
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    };

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  thumbnail: string;
  createdAt: string;
  updatedAt: string;
  published: boolean;
  featured?: boolean;
  tags?: string[];
  readingTime?: number;
  content: BlogBlock[];
}

export interface BlogContentProps {
  content: BlogBlock[];
}

export interface RenderTextProps {
  value: BlogText;
}
