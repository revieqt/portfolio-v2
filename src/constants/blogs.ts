import type { Blog } from "@/src/types/blog";

export const blogs: Blog[] = [
  {
    id: "1",
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    excerpt:
      "Learn the fundamentals of React and how to build your first component-based application.",
    thumbnail: "https://placehold.co/1200x675/202938/FFFFFF?text=React",
    createdAt: "2026-10-15",
    updatedAt: "2026-10-18",
    published: true,
    featured: true,
    tags: ["React", "JavaScript", "Frontend"],
    readingTime: 5,
    content: [
      {
        type: "h1",
        text: "Introduction to React",
      },
      {
        type: "text",
        text: [
          { type: "bold", text: "React" },
          {
            type: "code",
            text: " is a JavaScript library",
          },
          {
            type: "italic",
            text: " for building user interfaces.",
          },
        ],
      },
      {
        type: "h2",
        text: "Why use React?",
      },
      {
        type: "list",
        style: "unordered",
        items: [
          "Component-based architecture",
          "Reusable UI elements",
          "Efficient rendering",
        ],
      },
      {
        type: "note",
        title: "Remember",
        text: "React applications are built using reusable components.",
        variant: "info",
      },
      {
        type: "code",
        language: "tsx",
        title: "HelloWorld.tsx",
        code: `export default function HelloWorld() {
  return <h1>Hello, World!</h1>;
}`,
      },
      {
        type: "quote",
        text: "The best way to learn programming is by building something.",
        author: "Developer principle",
      },
      {
        type: "divider",
      },
      {
        type: "h2",
        text: "Conclusion",
      },
      {
        type: "text",
        text: "Start small, practice consistently, and build projects as you learn.",
      },
    ],
  },
  {
    id: "2",
    slug: "understanding-typescript",
    title: "Understanding TypeScript",
    excerpt:
      "A beginner-friendly introduction to static typing and how TypeScript improves JavaScript development.",
    thumbnail: "https://placehold.co/1200x675/3178C6/FFFFFF?text=TypeScript",
    createdAt: "2026-10-20",
    updatedAt: "2026-10-20",
    published: true,
    tags: ["TypeScript", "JavaScript"],
    readingTime: 7,
    content: [
      {
        type: "h1",
        text: "What is TypeScript?",
      },
      {
        type: "text",
        text: "TypeScript is a strongly typed programming language built on top of JavaScript.",
      },
      {
        type: "code",
        language: "ts",
        code: `const greeting: string = "Hello, TypeScript!";`,
      },
    ],
  },
];