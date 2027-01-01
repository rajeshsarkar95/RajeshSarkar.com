import { isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import CodeBlock from "@/components/blog/CodeBlock";
import { taxonomySlug } from "@/lib/blog";

function headingText(node: ReactNode): string {
  if (node === null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) return node.map(headingText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return headingText(node.props.children);
  }
  return "";
}

export default function ArticleBody({ markdown }: { markdown: string }) {
  const seenIds = new Map<string, number>();
  const headingId = (children: ReactNode) => {
    const baseId = taxonomySlug(headingText(children)) || "section";
    const count = seenIds.get(baseId) ?? 0;
    seenIds.set(baseId, count + 1);
    return count ? `${baseId}-${count + 1}` : baseId;
  };

  return (
    <div className="article-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
          h2: ({ children }) => {
            return <h2 id={headingId(children)}>{children}</h2>;
          },
          h3: ({ children }) => {
            return <h3 id={headingId(children)}>{children}</h3>;
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
