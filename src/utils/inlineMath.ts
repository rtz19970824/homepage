import katex from 'katex';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Renders inline `$...$` KaTeX math inside short metadata strings (titles, abstracts, nav cards)
 * while HTML-escaping all non-math segments.
 */
export function renderInlineMath(text: string): string {
  if (!text.includes('$')) return escapeHtml(text);

  const pattern = /(?<!\\)\$([^$\n]+?)(?<!\\)\$/g;
  let out = '';
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      out += escapeHtml(text.slice(lastIndex, start).replaceAll('\\$', '$'));
    }
    const expr = match[1].trim();
    out += katex.renderToString(expr, {
      throwOnError: true,
      displayMode: false,
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    out += escapeHtml(text.slice(lastIndex).replaceAll('\\$', '$'));
  }

  return out;
}

const SYMBOL_MAP: Array<[RegExp, string]> = [
  [/\\mathbb\{R\}/g, 'ℝ'],
  [/\\mathbb\{Q\}/g, 'ℚ'],
  [/\\mathbb\{Z\}/g, 'ℤ'],
  [/\\mathbb\{C\}/g, 'ℂ'],
  [/\\mathbb\{F\}/g, '𝔽'],
  [/\\mathbb\{N\}/g, 'ℕ'],
  [/\\sqrt\{([^{}]*)\}/g, '√($1)'],
  [/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2'],
  [/\\(?:mathrm|operatorname|text|mathbf|mathcal|mathsf|mathit)\{([^{}]*)\}/g, '$1'],
  [/\\(log|exp|min|max|sup|inf|sin|cos|det|dim|rank)\b/g, '$1'],
  [/\\omega\b/g, 'ω'],
  [/\\alpha\b/g, 'α'],
  [/\\beta\b/g, 'β'],
  [/\\gamma\b/g, 'γ'],
  [/\\delta\b/g, 'δ'],
  [/\\Delta\b/g, 'Δ'],
  [/\\(?:varepsilon|epsilon)\b/g, 'ε'],
  [/\\theta\b/g, 'θ'],
  [/\\kappa\b/g, 'κ'],
  [/\\lambda\b/g, 'λ'],
  [/\\mu\b/g, 'μ'],
  [/\\nu\b/g, 'ν'],
  [/\\rho\b/g, 'ρ'],
  [/\\sigma\b/g, 'σ'],
  [/\\tau\b/g, 'τ'],
  [/\\(?:varphi|phi)\b/g, 'φ'],
  [/\\psi\b/g, 'ψ'],
  [/\\pi\b/g, 'π'],
  [/\\ell\b/g, 'ℓ'],
  [/\\triangle\b/g, '△'],
  [/\\infty\b/g, '∞'],
  [/\\geq?\b/g, '≥'],
  [/\\leq?\b/g, '≤'],
  [/\\neq?\b/g, '≠'],
  [/\\approx\b/g, '≈'],
  [/\\subseteq\b/g, '⊆'],
  [/\\subset\b/g, '⊂'],
  [/\\notin\b/g, '∉'],
  [/\\in\b/g, '∈'],
  [/\\cup\b/g, '∪'],
  [/\\cap\b/g, '∩'],
  [/\\forall\b/g, '∀'],
  [/\\exists\b/g, '∃'],
  [/\\pm\b/g, '±'],
  [/\\mp\b/g, '∓'],
  [/\\sum\b/g, '∑'],
  [/\\prod\b/g, '∏'],
  [/\\times\b/g, '×'],
  [/\\cdot\b/g, '·'],
  [/\\oplus\b/g, '⊕'],
  [/\\otimes\b/g, '⊗'],
  [/\\implies\b/g, '⇒'],
  [/\\iff\b/g, '⇔'],
  [/\\mapsto\b/g, '↦'],
  [/\\(?:to|rightarrow)\b/g, '→'],
  [/\\langle\b/g, '⟨'],
  [/\\rangle\b/g, '⟩'],
  [/\\[,;:!]/g, ' '],
  [/\\([{}])/g, '$1'],
];

/**
 * Strips `$...$` delimiters and converts common LaTeX commands into clean plain text
 * for `<title>`, `<meta name="description">`, and HTML `title` attributes.
 */
export function stripMathToPlainText(text: string): string {
  if (!text.includes('$')) return text;

  return text
    .replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, rawExpr: string) => {
      let s = rawExpr.trim();
      for (const [re, rep] of SYMBOL_MAP) {
        s = s.replace(re, rep);
      }
      s = s
        .replace(/_\{([^{}]*)\}/g, '$1')
        .replace(/_([A-Za-z0-9])/g, '$1')
        .replace(/\^\{([^{}]*)\}/g, '^$1')
        .replace(/[{}]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      return s;
    })
    .replaceAll('\\$', '$');
}
