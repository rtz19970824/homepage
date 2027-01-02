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
  [/\\(?:overline|bar)\{([^{}])\}/g, '$1\u0304'],
  [/\\(?:overline|bar|hat|widehat|tilde|widetilde|vec)\{([^{}]*)\}/g, '$1'],
  [/\\sqrt\{([^{}]*)\}/g, '√($1)'],
  [/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2'],
  [/\\(?:mathrm|operatorname|text|mathbf|mathcal|mathsf|mathit)\{([^{}]*)\}/g, '$1'],
  [/\\(log|exp|min|max|sup|inf|sin|cos|det|dim|rank)(?![A-Za-z])/g, '$1'],
  [/\\omega(?![A-Za-z])/g, 'ω'],
  [/\\alpha(?![A-Za-z])/g, 'α'],
  [/\\beta(?![A-Za-z])/g, 'β'],
  [/\\gamma(?![A-Za-z])/g, 'γ'],
  [/\\delta(?![A-Za-z])/g, 'δ'],
  [/\\Delta(?![A-Za-z])/g, 'Δ'],
  [/\\(?:varepsilon|epsilon)(?![A-Za-z])/g, 'ε'],
  [/\\theta(?![A-Za-z])/g, 'θ'],
  [/\\kappa(?![A-Za-z])/g, 'κ'],
  [/\\lambda(?![A-Za-z])/g, 'λ'],
  [/\\mu(?![A-Za-z])/g, 'μ'],
  [/\\nu(?![A-Za-z])/g, 'ν'],
  [/\\rho(?![A-Za-z])/g, 'ρ'],
  [/\\sigma(?![A-Za-z])/g, 'σ'],
  [/\\tau(?![A-Za-z])/g, 'τ'],
  [/\\(?:varphi|phi)(?![A-Za-z])/g, 'φ'],
  [/\\psi(?![A-Za-z])/g, 'ψ'],
  [/\\pi(?![A-Za-z])/g, 'π'],
  [/\\ell(?![A-Za-z])/g, 'ℓ'],
  [/\\triangle(?![A-Za-z])/g, '△'],
  [/\\infty(?![A-Za-z])/g, '∞'],
  [/\\geq?(?![A-Za-z])/g, '≥'],
  [/\\leq?(?![A-Za-z])/g, '≤'],
  [/\\neq?(?![A-Za-z])/g, '≠'],
  [/\\approx(?![A-Za-z])/g, '≈'],
  [/\\subseteq(?![A-Za-z])/g, '⊆'],
  [/\\subset(?![A-Za-z])/g, '⊂'],
  [/\\notin(?![A-Za-z])/g, '∉'],
  [/\\in(?![A-Za-z])/g, '∈'],
  [/\\cup(?![A-Za-z])/g, '∪'],
  [/\\cap(?![A-Za-z])/g, '∩'],
  [/\\forall(?![A-Za-z])/g, '∀'],
  [/\\exists(?![A-Za-z])/g, '∃'],
  [/\\pm(?![A-Za-z])/g, '±'],
  [/\\mp(?![A-Za-z])/g, '∓'],
  [/\\sum(?![A-Za-z])/g, '∑'],
  [/\\prod(?![A-Za-z])/g, '∏'],
  [/\\times(?![A-Za-z])/g, '×'],
  [/\\cdot(?![A-Za-z])/g, '·'],
  [/\\oplus(?![A-Za-z])/g, '⊕'],
  [/\\otimes(?![A-Za-z])/g, '⊗'],
  [/\\implies(?![A-Za-z])/g, '⇒'],
  [/\\iff(?![A-Za-z])/g, '⇔'],
  [/\\mapsto(?![A-Za-z])/g, '↦'],
  [/\\(?:to|rightarrow)(?![A-Za-z])/g, '→'],
  [/\\langle(?![A-Za-z])/g, '⟨'],
  [/\\rangle(?![A-Za-z])/g, '⟩'],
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
