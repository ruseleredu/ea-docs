/**
 * SPICE / ngspice syntax highlighting for Docusaurus (Prism).
 *
 * docusaurus.config.js:   clientModules: ['./src/prism-spice.js'],
 * Markdown:               ```spice        (also ```ngspice, ```cir)
 *
 * The aliases map SPICE tokens to standard Prism token names, so every Prism
 * theme colours them, light or dark.
 */
import {Prism} from 'prism-react-renderer';

const COMMANDS =
  'ac|alias|alter|altermod|alterparam|asciiplot|aspice|bug|cd|cdump|circbyline|codemodel|compose|cutout|dc|' +
  'define|deftype|delete|destroy|devhelp|diff|display|disto|echo|edit|edisplay|eprint|eprvcd|esave|fft|fourier|' +
  'getcwd|gnuplot|hardcopy|help|history|inventory|iplot|jobs|let|linearize|listing|load|meas|mc_source|noise|op|' +
  'option|options|osdi|plot|pre_\\w+|print|psd|pss|pz|quit|rehash|remcirc|remzerovec|reset|reshape|resume|rspice|run|' +
  'rusage|save|sens|set|setcirc|setcs|setplot|setscale|setseed|settype|shell|shift|show|showmod|snload|snsave|' +
  'source|sp|spec|status|step|stop|strcmp|strslice|strstr|sysinfo|tf|trace|tran|transpose|unalias|undefine|unlet|' +
  'unset|version|where|wrdata|write|wrnodev|wrs2p|' +
  // CIDER cards
  '[xyz]\\.mesh|boundary|contact|domain|doping|electrode|interface|material|method|mobility|models|output|region';

// Tokens that may appear anywhere in a line, also inside '...' and {...}
const expression = {
  placeholder: {pattern: /<\w[^<>\n]*>/, alias: 'variable'},
  // $name, $&vector, @device[param], node#branch
  variable: /\$[&?#]?\w+|@[\w.:]+(?:\[\w+\])?|\b[\w.]+#\w+/,
  parameter: {pattern: /(^|[^\w.])[a-z_][\w.]*(?=[ \t]*=(?!=))/im, lookbehind: true, alias: 'attr-name'},
  function: /\b[a-z_]\w*(?=\()/i,
  // 10, 1e-9, .5u, 4.7k, 100MEG, 10pF
  number: {
    pattern: /(^|[^\w.])(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:meg|mil|[tgkmuµnpfa])?[a-zΩ]*(?![\w.])/im,
    lookbehind: true,
  },
  operator: /\*\*|&&|\|\||[=!<>]=|<>|[-+*/^%=<>!&|?~]/,
  punctuation: /[()[\]{},:]/,
};

const spice = {
  comment: [
    /^[ \t]*\*.*/m,                                            // * whole line
    /;.*/,                                                     // ; end of line
    {pattern: /(^|\s)(?:\$(?=\s)|\/\/).*/m, lookbehind: true}, // $ or // end of line
  ],
  string: /"[^"\n]*"/,
  quoted: {
    pattern: /'[^'\n]*'/,
    inside: {quote: {pattern: /^'|'$/, alias: 'string'}, ...expression},
  },
  // the name defined or used by .model NAME, .subckt NAME, .ends NAME
  definition: {
    pattern: /(^[ \t]*\.(?:model|subckt|ends)[ \t]+)[^\s(]+/im,
    lookbehind: true,
    alias: ['class-name', 'constant'],
  },
  path: {
    pattern: /(^[ \t]*\.(?:include|inc|lib)[ \t]+)[^\s"'<$;]+/im,
    lookbehind: true,
    alias: 'string',
  },
  // Indentation stays outside the tokens (lookbehind): a greedy rule whose match
  // starts earlier than an existing token would replace that token.
  directive: {pattern: /(^[ \t]*)\.[a-z]\w*/im, lookbehind: true, alias: 'keyword'},
  continuation: {pattern: /(^[ \t]*)\+/m, lookbehind: true, alias: 'operator'},
  keyword: {pattern: /(^[ \t]*)(?:if|else|end|while|dowhile|repeat|foreach|break|continue|goto|label)(?=\s|$)/im, lookbehind: true},
  command: {
    // at the start of a line, or after the ngspice prompt
    pattern: new RegExp(`(^[ \\t]*(?:ngspice[ \\t]*\\d*[ \\t]*-?>[ \\t]*)?)(?:${COMMANDS})(?=\\s|$)(?![ \\t]*=)`, 'im'),
    lookbehind: true,
    alias: 'keyword',
  },
  prompt: {pattern: /(^[ \t]*)ngspice[ \t]*\d*[ \t]*-?>/im, lookbehind: true, alias: 'comment'},
  // R1, Vin, Xamp... : the first word of a line that goes on like an instance,
  // which keeps title lines and prose from being coloured
  instance: {
    // ("RXXXXXXX n+ n- value" is how the manual writes the general form)
    pattern: /(^[ \t]*)(?:[a-z]([xyz])\2\2+\b|[a-z][\w.:$@!%-]*(?=[ \t]+[^\s=][^\n]*[\d=<{[(])(?![^\n]*:[ \t]*$))/im,
    lookbehind: true,
    alias: 'function',
  },
  ...expression,
};

// Without `greedy`, Prism lets ^ match right after any earlier token, so in
// "R1 in out 10k" the nodes would be taken for instances as well.
const greedy = (rule) =>
  Array.isArray(rule) ? rule.map(greedy) :
  rule instanceof RegExp ? {pattern: rule, greedy: true} : {...rule, greedy: true};
for (const name of Object.keys(spice)) {
  if (!(name in expression)) spice[name] = greedy(spice[name]);
}

Prism.languages.spice = spice;
Prism.languages.ngspice = spice;
Prism.languages.cir = spice;
