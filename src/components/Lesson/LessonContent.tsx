import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './LessonContent.css';

interface LessonContentProps {
  body: string;
}

export function LessonContent({ body }: LessonContentProps) {
  return (
    <div className="lesson-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...props }) {
            const isBlock = className?.startsWith('language-');
            if (isBlock) {
              return (
                <div className="lesson-content__snippet">
                  <div className="lesson-content__snippet-lang">
                    {className?.replace('language-', '')}
                  </div>
                  <code className={className} {...props}>
                    {children}
                  </code>
                </div>
              );
            }
            return <code className="lesson-content__inline-code" {...props}>{children}</code>;
          },
          table({ children }) {
            return (
              <div className="lesson-content__table-wrap">
                <table>{children}</table>
              </div>
            );
          },
        }}
      >
        {body}
      </ReactMarkdown>
    </div>
  );
}
