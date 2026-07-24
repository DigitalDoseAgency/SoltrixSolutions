/**
 * Converts Markdown text into clean, styled HTML string.
 * Preserves raw Markdown input in state/database while producing formatted HTML for rendering.
 */
export function parseMarkdown(markdown = "") {
  if (!markdown) return "";

  let html = markdown;

  // Code blocks (fenced ```)
  html = html.replace(/```([a-z]*)\n?([\s\S]*?)```/g, (match, lang, code) => {
    const escapedCode = code.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<pre class="bg-zinc-900 text-zinc-100 p-4 rounded-xl overflow-x-auto text-sm font-mono my-6 shadow-inner border border-zinc-800"><code>${escapedCode.trim()}</code></pre>`;
  });

  // Inline code (`code`)
  html = html.replace(/`([^`]+)`/g, (match, code) => {
    const escapedCode = code.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<code class="bg-zinc-100 dark:bg-zinc-800/80 text-orange-600 dark:text-orange-400 px-1.5 py-0.5 rounded text-sm font-mono border border-zinc-200 dark:border-zinc-700/60">${escapedCode}</code>`;
  });

  // Headings (# to ######)
  html = html.replace(/^###### (.*$)/gim, '<h6 class="text-base font-bold text-zinc-900 dark:text-white mt-6 mb-2">$1</h6>');
  html = html.replace(/^##### (.*$)/gim, '<h5 class="text-lg font-bold text-zinc-900 dark:text-white mt-6 mb-2">$1</h5>');
  html = html.replace(/^#### (.*$)/gim, '<h4 class="text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3">$1</h4>');
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-2xl font-bold text-zinc-900 dark:text-white mt-8 mb-3">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-3xl font-extrabold text-zinc-900 dark:text-white mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-4xl font-black text-zinc-900 dark:text-white mt-10 mb-5 pb-3 border-b border-zinc-200 dark:border-zinc-800">$1</h1>');

  // Blockquotes (> quote)
  html = html.replace(/^\>\s?(.*$)/gim, '<blockquote class="border-l-4 border-orange-500 pl-4 py-2 my-6 italic text-zinc-700 dark:text-zinc-300 bg-orange-50/40 dark:bg-orange-950/20 rounded-r-lg">$1</blockquote>');

  // Images ![alt](url)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="my-6 rounded-2xl w-full max-h-[450px] object-cover shadow-lg border border-zinc-200 dark:border-zinc-800" onError="this.style.display=\'none\'" />');

  // Links [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-orange-600 dark:text-orange-400 font-semibold underline underline-offset-4 hover:text-orange-700 dark:hover:text-orange-300 transition-colors">$1</a>');

  // Bold **text** or __text__
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-zinc-900 dark:text-white">$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong class="font-bold text-zinc-900 dark:text-white">$1</strong>');

  // Italic *text* or _text_
  html = html.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em class="italic">$1</em>');

  // Horizontal Rules (--- or ***)
  html = html.replace(/^(---|[*]{3})$/gim, '<hr class="my-8 border-zinc-200 dark:border-zinc-800" />');

  // Unordered list items (- item or * item)
  html = html.replace(/^[\s]*[-\*]\s+(.*$)/gim, '<li class="ml-4 list-disc text-zinc-700 dark:text-zinc-300 my-1 font-normal">$1</li>');

  // Numbered list items (1. item)
  html = html.replace(/^[\s]*\d+\.\s+(.*$)/gim, '<li class="ml-4 list-decimal text-zinc-700 dark:text-zinc-300 my-1 font-normal">$1</li>');

  // Group list items into <ul> and <ol> blocks
  html = html.replace(/(<li class="[^"]*list-disc[^"]*">.*<\/li>\s*)+/g, '<ul class="my-4 space-y-1">$&</ul>');
  html = html.replace(/(<li class="[^"]*list-decimal[^"]*">.*<\/li>\s*)+/g, '<ol class="my-4 space-y-1">$&</ol>');

  // Paragraphs
  const blocks = html.split(/\n\s*\n/);
  html = blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (/^<(h[1-6]|pre|blockquote|hr|img|ul|ol|p)/i.test(trimmed)) {
        return trimmed;
      }
      return `<p class="my-4 leading-relaxed text-zinc-700 dark:text-zinc-300">${trimmed.replace(/\n/g, "<br/>")}</p>`;
    })
    .join("\n");

  return html;
}
