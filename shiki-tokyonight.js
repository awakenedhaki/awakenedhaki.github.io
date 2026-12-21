/**
 * Dark code theme: the owner's Neovim, written as a Shiki (TextMate) theme.
 *
 * Neovim runs folke/tokyonight.nvim, style "night", with the background set
 * to #05060e, and highlights with tree-sitter. Shiki's bundled "tokyo-night"
 * is a different theme (the VS Code one), so its colours do not match what
 * the editor shows. These rules map TextMate scopes onto the colours
 * tokyonight gives the matching tree-sitter groups
 * (lua/tokyonight/groups/treesitter.lua and base.lua):
 *
 *   @keyword                purple, italic   (return, with, pass, lambda)
 *   @keyword.function       magenta          (def)
 *   Conditional, Repeat     magenta          (if/else, for/while; link to Statement)
 *   @keyword.import         cyan             (import, from; Include -> PreProc)
 *   @keyword.operator       blue5            (and, or, not, in, is)
 *   @function, calls        blue
 *   @function.builtin       blue1            (print, len, zip)
 *   @type                   blue1            (class names)
 *   @type.builtin           blue1 at 80% on the background (str, int, list)
 *   @variable               fg
 *   @variable.builtin       red              (self, cls)
 *   @variable.parameter     yellow
 *   @variable.member        green1           (obj.attribute)
 *   @string                 green
 *   @string.documentation   yellow           (docstrings)
 *   @string.escape          magenta
 *   @number, @boolean       orange
 *   @operator               blue5
 *   @punctuation.bracket    fg_dark
 *   @punctuation.delimiter  blue5            (, . :)
 *   @attribute              cyan             (decorators)
 *
 * TextMate scopes are coarser than tree-sitter captures, so a few cases
 * cannot be told apart: Python's None takes the boolean orange (Neovim
 * shows it blue1), and every flow keyword, `return` included, takes the
 * conditional magenta.
 *
 * One deliberate change: comments are a lifted dark5 (#8188b0) rather than
 * tokyonight's comment grey (#565f89), which is under the 4.5:1 the site
 * holds all text to on the code tile (tests/unit/contrast.test.js). dark5
 * itself (#737aa2) passed on the old #0c0e14 tile but not on #1c2023.
 */

const c = {
	bg: '#05060e', // init.lua's override
	fg: '#c0caf5',
	fg_dark: '#a9b1d6',
	comment: '#8188b0', // dark5, lifted; see above
	blue: '#7aa2f7',
	blue1: '#2ac3de',
	blue1_80: '#239db4', // Util.blend_bg(blue1, 0.8) on #05060e
	blue5: '#89ddff',
	blue6: '#b4f9f8',
	cyan: '#7dcfff',
	green: '#9ece6a',
	green1: '#73daca',
	magenta: '#bb9af7',
	orange: '#ff9e64',
	purple: '#9d7cd8',
	red: '#f7768e',
	yellow: '#e0af68'
};

/**
 * One TextMate rule. `fontStyle: ''` is set explicitly where Neovim draws
 * upright text, because a TextMate rule otherwise inherits italics from a
 * broader rule (keyword.control from keyword).
 */
const rule = (scope, foreground, fontStyle) => ({
	scope,
	settings: fontStyle === undefined ? { foreground } : { foreground, fontStyle }
});

export const tokyonightNvim = {
	name: 'tokyonight-night-nvim',
	type: 'dark',
	colors: {
		'editor.background': c.bg,
		'editor.foreground': c.fg
	},
	tokenColors: [
		{ settings: { foreground: c.fg } },

		rule(['comment', 'punctuation.definition.comment'], c.comment, 'italic'),

		// Strings, docstrings and what sits inside them
		rule(['string', 'punctuation.definition.string'], c.green),
		rule(
			['string.quoted.docstring', 'string.quoted.docstring punctuation.definition.string'],
			c.yellow
		),
		rule(['constant.character.escape', 'constant.character.format'], c.magenta),
		rule(['string.regexp'], c.blue6),
		rule(
			['meta.fstring.python storage.type.format', 'constant.character.format.placeholder'],
			c.blue5
		),

		// Numbers, booleans and other constants
		rule(['constant.numeric', 'constant.language', 'constant.other.caps'], c.orange),
		rule(['support.constant'], c.blue1),

		// Keywords
		rule(['keyword', 'storage.modifier'], c.purple, 'italic'),
		rule(['keyword.control', 'keyword.other.DML', 'keyword.other.DDL'], c.magenta, ''),
		rule(['storage.type.function', 'storage.type.class', 'storage.type.function.lambda'], c.magenta, ''),
		rule(['keyword.control.import', 'keyword.control.from', 'keyword.control.export'], c.cyan, ''),
		rule(
			['keyword.operator', 'keyword.operator.logical', 'keyword.operator.word', 'keyword.operator.star'],
			c.blue5,
			''
		),

		// Functions
		rule(['entity.name.function', 'meta.function-call.generic', 'support.function'], c.blue),
		rule(['support.function.builtin', 'support.function.aggregate'], c.blue1),
		rule(['entity.name.function.decorator', 'punctuation.definition.decorator'], c.cyan),

		// Types
		rule(['entity.name.type', 'entity.name.class', 'entity.other.inherited-class'], c.blue1),
		rule(['support.type', 'storage.type'], c.blue1_80),

		// Variables
		rule(['variable', 'meta.function-call.arguments'], c.fg),
		rule(['variable.parameter', 'variable.parameter.function.language'], c.yellow),
		rule(['variable.language', 'variable.language.special.self'], c.red),
		rule(['meta.attribute', 'variable.other.property', 'variable.other.member', 'entity.name.tag'], c.green1),

		// Punctuation: brackets are quiet, separators and accessors are blue5
		rule(
			[
				'punctuation.parenthesis',
				'punctuation.definition.arguments',
				'punctuation.definition.parameters',
				'punctuation.definition.list',
				'punctuation.definition.dict',
				'punctuation.definition.tuple',
				'punctuation.section'
			],
			c.fg_dark
		),
		rule(['punctuation.separator', 'punctuation.accessor', 'punctuation.terminator'], c.blue5)
	]
};
