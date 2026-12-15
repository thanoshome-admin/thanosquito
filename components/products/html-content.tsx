import parse from "html-react-parser";

type HtmlContentProps = {
  html: string;
};

export function HtmlContent({ html }: HtmlContentProps) {
  return <>{parse(html)}</>;
}
