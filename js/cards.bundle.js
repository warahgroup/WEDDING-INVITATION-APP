/* Wedding card engine: colour + motifs + stencils. window.CardStencils.render(id, data, palette, opts) */
window.CardWidths={"Cinzel-500":[0.25,0.243,0.331,0.549,0.499,0.703,0.7,0.18,0.366,0.366,0.387,0.481,0.2,0.38,0.193,0.413,0.615,0.36,0.574,0.523,0.595,0.517,0.583,0.516,0.569,0.583,0.193,0.2,0.485,0.481,0.481,0.429,0.981,0.714,0.615,0.767,0.814,0.595,0.559,0.811,0.829,0.354,0.344,0.69,0.58,0.938,0.849,0.852,0.603,0.852,0.7,0.509,0.634,0.797,0.736,0.978,0.684,0.675,0.654,0.36,0.413,0.36,0.533,0.5,0.472,0.657,0.581,0.698,0.756,0.552,0.527,0.738,0.748,0.341,0.32,0.64,0.54,0.873,0.779,0.775,0.564,0.774,0.637,0.48,0.585,0.702,0.654,0.889,0.634,0.639,0.608,0.351,0.249,0.351,0.493],"Cinzel-700":[0.25,0.269,0.363,0.575,0.558,0.74,0.807,0.2,0.423,0.423,0.388,0.481,0.231,0.38,0.222,0.426,0.653,0.393,0.617,0.563,0.619,0.554,0.63,0.545,0.603,0.63,0.222,0.231,0.493,0.481,0.481,0.462,0.99,0.717,0.674,0.78,0.828,0.632,0.596,0.836,0.862,0.387,0.385,0.757,0.617,0.953,0.865,0.879,0.656,0.883,0.747,0.578,0.667,0.821,0.728,0.971,0.729,0.702,0.661,0.417,0.426,0.417,0.553,0.5,0.537,0.644,0.604,0.683,0.748,0.564,0.535,0.73,0.751,0.352,0.341,0.673,0.549,0.863,0.779,0.777,0.586,0.767,0.658,0.515,0.599,0.705,0.637,0.87,0.65,0.636,0.607,0.38,0.257,0.38,0.494],"CormorantGaramond-500":[0.234,0.252,0.289,0.526,0.414,0.574,0.703,0.143,0.309,0.309,0.448,0.398,0.222,0.323,0.2,0.344,0.477,0.332,0.402,0.391,0.453,0.409,0.465,0.429,0.489,0.465,0.2,0.227,0.407,0.468,0.407,0.332,0.722,0.706,0.57,0.684,0.696,0.542,0.513,0.719,0.761,0.335,0.327,0.652,0.537,0.842,0.73,0.766,0.546,0.766,0.681,0.499,0.637,0.7,0.664,0.925,0.65,0.612,0.598,0.274,0.344,0.274,0.392,0.398,0.213,0.42,0.512,0.415,0.512,0.411,0.305,0.447,0.502,0.27,0.259,0.491,0.261,0.768,0.52,0.482,0.511,0.492,0.369,0.338,0.338,0.497,0.436,0.675,0.439,0.432,0.405,0.289,0.168,0.283,0.443],"CormorantGaramond-500i":[0.234,0.219,0.325,0.438,0.384,0.522,0.755,0.132,0.283,0.283,0.448,0.398,0.227,0.305,0.2,0.305,0.441,0.291,0.366,0.346,0.426,0.374,0.422,0.389,0.44,0.422,0.2,0.222,0.407,0.468,0.407,0.295,0.722,0.602,0.534,0.586,0.62,0.519,0.484,0.631,0.672,0.317,0.292,0.604,0.499,0.735,0.652,0.652,0.512,0.652,0.62,0.465,0.553,0.619,0.595,0.826,0.579,0.531,0.55,0.25,0.305,0.249,0.353,0.363,0.166,0.437,0.439,0.346,0.446,0.347,0.264,0.382,0.448,0.247,0.242,0.415,0.24,0.679,0.468,0.401,0.406,0.417,0.345,0.306,0.297,0.468,0.437,0.621,0.424,0.446,0.344,0.261,0.152,0.262,0.443],"CormorantGaramond-600":[0.234,0.257,0.295,0.526,0.418,0.574,0.709,0.147,0.309,0.309,0.448,0.398,0.222,0.323,0.204,0.348,0.477,0.332,0.402,0.392,0.454,0.409,0.465,0.429,0.489,0.465,0.204,0.229,0.407,0.468,0.407,0.336,0.726,0.711,0.582,0.683,0.7,0.547,0.518,0.725,0.762,0.339,0.333,0.653,0.541,0.85,0.732,0.766,0.549,0.766,0.689,0.507,0.64,0.701,0.662,0.918,0.649,0.616,0.602,0.274,0.348,0.274,0.392,0.398,0.213,0.42,0.514,0.42,0.511,0.414,0.305,0.449,0.505,0.266,0.261,0.491,0.265,0.772,0.523,0.486,0.512,0.497,0.374,0.337,0.337,0.501,0.438,0.68,0.44,0.43,0.405,0.289,0.168,0.283,0.443],"GreatVibes-400":[0.171,0.312,0.206,0.801,0.452,0.624,0.61,0.106,0.532,0.512,0.553,0.343,0.215,0.404,0.205,0.501,0.458,0.303,0.392,0.387,0.406,0.372,0.395,0.347,0.384,0.402,0.295,0.296,0.235,0.378,0.253,0.405,1.028,0.716,1.047,0.714,1.05,0.819,1.053,0.702,1.395,0.917,0.972,1.203,0.716,1.336,1.044,0.73,0.925,0.756,1.028,0.926,0.933,0.947,0.98,1.351,0.791,0.963,0.681,0.411,0.831,0.451,0.321,0.729,0.183,0.358,0.327,0.263,0.372,0.256,0.194,0.396,0.336,0.176,0.178,0.36,0.213,0.509,0.338,0.338,0.336,0.347,0.259,0.267,0.201,0.356,0.309,0.495,0.334,0.381,0.343,0.549,0.463,0.508,0.373],"Italiana-400":[0.299,0.282,0.324,0.6,0.583,0.653,0.9,0.1,0.3,0.3,0.556,0.654,0.092,0.4,0.11,0.491,0.646,0.399,0.439,0.375,0.444,0.348,0.5,0.414,0.54,0.5,0.25,0.25,0.569,0.739,0.569,0.431,1.07,0.622,0.57,0.617,0.622,0.525,0.503,0.649,0.591,0.318,0.293,0.601,0.48,0.794,0.593,0.72,0.572,0.72,0.601,0.515,0.49,0.629,0.59,0.846,0.551,0.533,0.545,0.43,0.6,0.43,0.56,0.437,0.299,0.519,0.52,0.481,0.598,0.499,0.255,0.511,0.556,0.243,0.231,0.437,0.233,0.8,0.526,0.56,0.53,0.521,0.359,0.422,0.334,0.526,0.47,0.79,0.508,0.486,0.468,0.4,0.284,0.399,0.588],"JosefinSans-300":[0.307,0.201,0.312,0.574,0.567,0.75,0.711,0.154,0.398,0.402,0.335,0.546,0.201,0.302,0.165,0.348,0.619,0.315,0.507,0.52,0.518,0.527,0.529,0.476,0.514,0.529,0.176,0.202,0.647,0.712,0.625,0.455,0.993,0.706,0.59,0.691,0.736,0.639,0.578,0.741,0.752,0.275,0.33,0.655,0.603,0.906,0.822,0.862,0.554,0.882,0.633,0.581,0.577,0.707,0.702,0.993,0.62,0.661,0.703,0.351,0.349,0.351,0.472,0.603,0.231,0.559,0.562,0.433,0.562,0.487,0.324,0.564,0.512,0.225,0.224,0.451,0.225,0.787,0.512,0.519,0.562,0.562,0.342,0.368,0.325,0.509,0.454,0.665,0.405,0.454,0.404,0.306,0.242,0.341,0.402],"JosefinSans-600":[0.32,0.202,0.35,0.58,0.567,0.792,0.731,0.169,0.405,0.406,0.335,0.552,0.204,0.305,0.17,0.399,0.625,0.335,0.56,0.525,0.542,0.521,0.551,0.495,0.527,0.541,0.178,0.204,0.583,0.719,0.576,0.461,1.041,0.699,0.63,0.695,0.76,0.658,0.593,0.756,0.792,0.317,0.379,0.689,0.63,0.935,0.844,0.855,0.611,0.89,0.67,0.582,0.583,0.741,0.726,1.014,0.693,0.704,0.716,0.367,0.406,0.367,0.477,0.609,0.291,0.597,0.605,0.465,0.605,0.533,0.402,0.612,0.569,0.266,0.274,0.517,0.266,0.84,0.569,0.555,0.605,0.605,0.39,0.423,0.373,0.561,0.51,0.678,0.49,0.51,0.487,0.372,0.287,0.383,0.436],"Marcellus-400":[0.3,0.245,0.328,0.53,0.455,0.869,0.769,0.178,0.301,0.301,0.358,0.65,0.205,0.41,0.205,0.436,0.806,0.295,0.532,0.504,0.573,0.466,0.558,0.489,0.538,0.554,0.235,0.235,0.65,0.65,0.65,0.399,0.983,0.678,0.561,0.677,0.714,0.49,0.466,0.742,0.727,0.265,0.249,0.646,0.46,1.018,0.739,0.806,0.512,0.806,0.591,0.455,0.597,0.71,0.658,1.014,0.698,0.621,0.642,0.311,0.436,0.311,0.5,0.5,0.5,0.517,0.584,0.505,0.604,0.542,0.32,0.584,0.568,0.241,0.237,0.486,0.241,0.884,0.568,0.601,0.584,0.584,0.392,0.354,0.384,0.568,0.476,0.751,0.523,0.501,0.466,0.311,0.5,0.311,0.65],"PinyonScript-400":[0.246,0.181,0.359,0.43,0.512,0.609,0.772,0.185,0.336,0.412,0.445,0.317,0.181,0.337,0.197,0.285,0.563,0.389,0.621,0.593,0.73,0.584,0.607,0.512,0.54,0.59,0.207,0.233,0.398,0.401,0.369,0.396,0.68,0.795,0.797,0.628,0.792,0.485,0.612,0.527,0.853,0.651,0.596,0.843,0.75,0.935,0.724,0.548,0.629,0.702,0.857,0.514,0.55,0.504,0.502,0.841,0.851,0.63,0.779,0.49,0.5,0.478,0.291,0.343,0.179,0.418,0.384,0.334,0.441,0.323,0.333,0.449,0.443,0.222,0.188,0.42,0.223,0.701,0.509,0.367,0.421,0.455,0.333,0.291,0.209,0.432,0.396,0.563,0.442,0.444,0.339,0.39,0.374,0.413,0.502],"PlayfairDisplay-500i":[0.254,0.28,0.328,0.634,0.571,0.776,0.832,0.201,0.373,0.373,0.491,0.582,0.264,0.505,0.256,0.466,0.584,0.352,0.514,0.496,0.522,0.463,0.54,0.492,0.554,0.527,0.289,0.297,0.599,0.659,0.6,0.454,0.853,0.637,0.648,0.678,0.74,0.615,0.573,0.716,0.773,0.357,0.652,0.697,0.592,0.884,0.788,0.745,0.607,0.798,0.68,0.565,0.666,0.686,0.642,0.929,0.713,0.691,0.654,0.321,0.492,0.321,0.533,0.744,0.321,0.535,0.518,0.442,0.554,0.442,0.328,0.457,0.547,0.309,0.284,0.527,0.285,0.825,0.588,0.502,0.562,0.522,0.441,0.394,0.342,0.577,0.53,0.683,0.539,0.481,0.451,0.324,0.335,0.324,0.648],"PlayfairDisplay-600":[0.239,0.28,0.346,0.626,0.557,0.733,0.877,0.202,0.31,0.31,0.484,0.578,0.268,0.487,0.264,0.37,0.63,0.379,0.509,0.475,0.516,0.445,0.547,0.439,0.547,0.538,0.282,0.293,0.604,0.639,0.604,0.491,0.882,0.655,0.655,0.7,0.758,0.625,0.585,0.724,0.786,0.364,0.352,0.695,0.603,0.909,0.716,0.775,0.622,0.775,0.677,0.569,0.652,0.686,0.655,0.947,0.672,0.612,0.599,0.314,0.37,0.314,0.531,0.591,0.291,0.511,0.578,0.493,0.592,0.505,0.345,0.545,0.602,0.308,0.287,0.574,0.303,0.899,0.608,0.559,0.593,0.578,0.459,0.457,0.352,0.597,0.501,0.781,0.53,0.514,0.474,0.324,0.243,0.324,0.662],"TiroDevanagariHindi-400":[0.26,0.319,0.412,0.605,0.531,0.814,0.751,0.239,0.397,0.397,0.458,0.581,0.297,0.353,0.297,0.377,0.563,0.372,0.53,0.523,0.581,0.547,0.571,0.503,0.539,0.57,0.297,0.297,0.581,0.581,0.581,0.412,0.916,0.679,0.637,0.721,0.774,0.64,0.607,0.788,0.84,0.37,0.329,0.715,0.614,0.969,0.793,0.802,0.592,0.802,0.693,0.547,0.68,0.767,0.678,1.012,0.696,0.62,0.656,0.409,0.377,0.409,0.584,0.4,0.36,0.493,0.58,0.471,0.589,0.497,0.33,0.548,0.596,0.298,0.282,0.55,0.292,0.896,0.603,0.571,0.588,0.578,0.41,0.424,0.362,0.583,0.502,0.764,0.52,0.499,0.496,0.395,0.304,0.395,0.581],"TiroTamil-400":[0.26,0.319,0.412,0.605,0.531,0.814,0.751,0.239,0.397,0.397,0.458,0.581,0.297,0.353,0.297,0.377,0.563,0.372,0.53,0.523,0.581,0.547,0.571,0.503,0.539,0.57,0.297,0.297,0.581,0.581,0.581,0.412,0.916,0.679,0.637,0.721,0.774,0.64,0.607,0.788,0.84,0.37,0.329,0.715,0.614,0.969,0.793,0.802,0.592,0.802,0.693,0.547,0.68,0.767,0.678,1.012,0.696,0.62,0.656,0.409,0.377,0.409,0.584,0.4,0.36,0.493,0.58,0.471,0.589,0.497,0.33,0.548,0.596,0.298,0.282,0.55,0.292,0.896,0.603,0.571,0.588,0.578,0.41,0.424,0.362,0.583,0.502,0.764,0.52,0.499,0.496,0.395,0.304,0.395,0.581]};
/* Card colour engine: OKLCH maths, WCAG contrast, harmony schemes, palette building and repair.
   Works in the browser (window.CardColor) and in Node (module.exports). No dependencies. */
(function (root) {
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const rgb2hex = c => '#' + c.map(v => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
  const lin = v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const delin = v => v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;

  function rgb2oklch(rgb) {
    const [r, g, b] = rgb.map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    const C = Math.hypot(A, B); let H = Math.atan2(B, A) * 180 / Math.PI; if (H < 0) H += 360;
    return [L, C, H];
  }
  function oklch2rgbRaw([L, C, H]) {
    const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ].map(delin);
  }
  const inGamut = c => c.every(v => v >= -0.0005 && v <= 1.0005);
  // keep hue and lightness, reduce chroma until the colour fits sRGB (perceptually faithful gamut mapping)
  function oklch(L, C, H) {
    L = clamp(L, 0, 1); let lo = 0, hi = C, rgb = oklch2rgbRaw([L, C, H]);
    if (inGamut(rgb)) return rgb2hex(rgb);
    for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; inGamut(oklch2rgbRaw([L, mid, H])) ? lo = mid : hi = mid; }
    return rgb2hex(oklch2rgbRaw([L, lo, H]));
  }
  const toLch = hex => rgb2oklch(hex2rgb(hex));
  const lum = hex => { const [r, g, b] = hex2rgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const mix = (a, b, t) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const hueDist = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

  // Move fg lightness away from bg (OKLCH, hue kept) until WCAG ratio >= min
  function ensureContrast(fg, bg, min) {
    if (contrast(fg, bg) >= min) return fg;
    const [L, C, H] = toLch(fg), bgL = toLch(bg)[0];
    const dir = bgL > 0.6 ? -1 : 1;
    for (let k = 1; k <= 60; k++) {
      const c = oklch(L + dir * k * 0.01, C, H);
      if (contrast(c, bg) >= min) return c;
    }
    return dir < 0 ? '#111111' : '#fafafa';
  }

  // Contrast floors per role (WCAG 2.x). Names and headings are large text (3:1 minimum) but we hold them to 4.5:1;
  // small body text gets 7:1 (AAA). Ornaments only need to be seen, not read.
  const RULES = {
    ink: { min: 7, against: 'bg', why: 'body text, AAA' },
    primary: { min: 4.5, against: 'bg', why: 'names and headings' },
    secondary: { min: 3, against: 'bg', why: 'large accents and lines' },
    metal: { min: 2.2, against: 'bg', why: 'foil ornaments' },
    accent: { min: 2, against: 'bg', why: 'small 10% details' },
    onSurface: { min: 4.5, against: 'surface', why: 'text on panels' }
  };

  // Classify the harmony from the hues of primary, secondary and accent (ignores near-neutrals)
  function classify(p) {
    // the field colour (bg on jewel/dark palettes, primary on light ones) sets the key hue
    const bgc = toLch(p.bg), key = bgc[1] > 0.04 ? bgc : toLch(p.primary);
    const sec = toLch(p.secondary), acc = toLch(p.accent);
    if (key[1] < 0.035) return acc[1] > 0.035 ? 'neutral + accent' : 'monochrome';
    const ds = sec[1] > 0.035 ? hueDist(key[2], sec[2]) : 0, da = acc[1] > 0.035 ? hueDist(key[2], acc[2]) : 0;
    const rel = d => d < 20 ? 'mono' : d <= 75 ? 'analog' : d < 150 ? 'triad' : 'comp';
    const a = rel(ds), b = rel(da);
    if (a === 'mono' && b === 'mono') return 'monochrome';
    if (a !== 'comp' && a !== 'triad' && b === 'analog') return 'analogous';
    if (a === 'triad' && b === 'triad' && hueDist(sec[2], acc[2]) > 90) return 'triadic';
    if (ds > 120 && da > 120 && hueDist(sec[2], acc[2]) > 30) return 'split-complementary';
    if (b === 'comp' && a !== 'comp') return 'analogous + complement accent';
    if (a === 'comp' || b === 'comp') return 'complementary';
    return 'analogous + triad accent';
  }

  // Validate every role, repair the ones that fail by shifting lightness only (hue and chroma kept)
  function repair(p) {
    const out = { ...p }, report = [];
    for (const [role, r] of Object.entries(RULES)) {
      if (role === 'onSurface') continue;
      const before = contrast(out[role], out[r.against]);
      if (before < r.min) out[role] = ensureContrast(out[role], out[r.against], r.min);
      report.push({ role, ratio: +contrast(out[role], out[r.against]).toFixed(2), min: r.min, fixed: before < r.min });
    }
    // ink and primary must also read on the panel colour
    for (const role of ['ink', 'primary']) {
      const before = contrast(out[role], out.surface);
      if (before < 4.5) out.surface = ensureContrast(out.surface, out[role], 4.5);
    }
    report.push({ role: 'ink/surface', ratio: +contrast(out.ink, out.surface).toFixed(2), min: 4.5, fixed: false });
    return { palette: out, report };
  }

  // Derived tones every stencil may use
  function derive(p) {
    const dark = toLch(p.bg)[0] < 0.5;
    const [mL, mC, mH] = toLch(p.metal);
    return {
      ...p, dark,
      metalHi: oklch(Math.min(0.95, mL + 0.16), mC * 0.7, mH + 6),
      metalLo: oklch(mL - 0.16, mC, mH - 6),
      line: mix(p.ink, p.bg, 0.55),
      soft: mix(p.secondary, p.bg, 0.72),
      softer: mix(p.secondary, p.bg, 0.86),
      tint: mix(p.primary, p.bg, 0.9),
      shade: mix(p.bg, dark ? '#000000' : p.primary, dark ? 0.35 : 0.06)
    };
  }

  // Build a palette from a base colour + harmony scheme + mood. 60-30-10: bg/surface 60, primary+secondary 30, accent 10.
  // The contrasting hue always goes to the accent role, which stencils only paint on small shapes (buds, dots, hairlines).
  const SCHEMES = {
    monochrome: h => [h, h + 8, h - 10],
    analogous: h => [h, h + 30, h - 32],
    complementary: h => [h, h + 24, h + 180],
    'split-complementary': h => [h, h + 150, h + 210],
    triadic: h => [h, h + 120, h + 240]
  };
  function generate({ base = '#8a1c1c', scheme = 'complementary', mood = 'light', name } = {}) {
    const [, bC, h] = toLch(base);
    const [h1, h2, h3] = SCHEMES[scheme](h).map(x => (x + 360) % 360);
    const c = Math.max(0.06, Math.min(bC, 0.16));
    const warm = hueDist(h, 70) < 90;
    const metalH = warm ? 78 : (hueDist(h, 0) < 40 ? 45 : 85);
    let p;
    if (mood === 'dark') {
      p = {
        bg: oklch(0.24, Math.min(c, 0.09), h1), surface: oklch(0.3, Math.min(c, 0.09), h1),
        ink: oklch(0.95, 0.02, h1 + 40), primary: oklch(0.84, 0.1, metalH),
        secondary: oklch(0.74, c * 0.6, h2), accent: oklch(0.66, Math.min(0.14, c), h3), metal: oklch(0.8, 0.11, metalH)
      };
    } else if (mood === 'jewel') {
      p = {
        bg: oklch(0.36, c, h1), surface: oklch(0.42, c, h1),
        ink: oklch(0.97, 0.015, metalH), primary: oklch(0.86, 0.11, metalH),
        secondary: oklch(0.78, c * 0.55, h2), accent: oklch(0.72, Math.min(0.13, c), h3), metal: oklch(0.82, 0.12, metalH)
      };
    } else {
      p = {
        bg: oklch(0.975, 0.012, h1 + 20), surface: oklch(0.93, 0.03, h1),
        ink: oklch(0.27, 0.04, h1), primary: oklch(0.44, c, h1),
        secondary: oklch(0.6, c * 0.75, h2), accent: oklch(0.58, Math.min(0.13, c), h3), metal: oklch(0.7, 0.11, metalH)
      };
    }
    const fixed = repair(p);
    return { id: 'gen-' + scheme + '-' + mood + '-' + Math.round(h), name: name || 'Custom', mood, scheme, ...fixed };
  }

  // Curated palettes, hand-tuned for Indian weddings; each is validated and repaired the same way
  const CURATED = [
    ['kumkum-gold', 'Kumkum and gold', 'dark', { bg: '#5a0f1a', surface: '#6e1825', ink: '#fbeedd', primary: '#ecc77d', secondary: '#f0b7a0', accent: '#3f9b72', metal: '#d9a94e' }],
    ['ivory-temple', 'Ivory temple', 'light', { bg: '#fbf5e9', surface: '#f1e3c8', ink: '#3a1f14', primary: '#8a1c1c', secondary: '#b5651d', accent: '#1f6f69', metal: '#b8892e' }],
    ['peacock', 'Peacock', 'dark', { bg: '#0c3a44', surface: '#124b56', ink: '#f4efe1', primary: '#e6c27a', secondary: '#5fbfb3', accent: '#c46fb6', metal: '#d6b25e' }],
    ['marigold-mehendi', 'Marigold and mehendi', 'light', { bg: '#fff5df', surface: '#ffe3ab', ink: '#3b2a12', primary: '#b4471a', secondary: '#6b7d2a', accent: '#a3195b', metal: '#b8862b' }],
    ['rani-emerald', 'Rani pink and emerald', 'light', { bg: '#fdf1f5', surface: '#f7d8e4', ink: '#3a0d22', primary: '#a8104a', secondary: '#0e6b50', accent: '#c99636', metal: '#b88a2c' }],
    ['midnight-gold', 'Midnight and gold', 'dark', { bg: '#121a33', surface: '#1b2546', ink: '#f3ecdc', primary: '#dcb86a', secondary: '#a7b8dc', accent: '#d26f80', metal: '#d8b46a' }],
    ['sage-blush', 'Sage and blush', 'light', { bg: '#f5f2eb', surface: '#e1e7d8', ink: '#2c3327', primary: '#4f6347', secondary: '#c08378', accent: '#b9925a', metal: '#a88a5a' }],
    ['terracotta', 'Terracotta and clay', 'light', { bg: '#f7ede3', surface: '#edd6c1', ink: '#3d2418', primary: '#a54b26', secondary: '#7a8a6a', accent: '#2f5763', metal: '#b08350' }],
    ['lavender-dusk', 'Lavender dusk', 'light', { bg: '#f4f0f9', surface: '#e3daf0', ink: '#2b2040', primary: '#56398a', secondary: '#9d7fc4', accent: '#c99a3e', metal: '#a58a5c' }],
    ['banana-leaf', 'Banana leaf and turmeric', 'light', { bg: '#f8f3e3', surface: '#dde9c9', ink: '#1f2a16', primary: '#2b6427', secondary: '#c08f17', accent: '#b8322a', metal: '#b0882e' }],
    ['plum-champagne', 'Plum and champagne', 'dark', { bg: '#3b1430', surface: '#4d1d40', ink: '#f7ead9', primary: '#ecd3a3', secondary: '#d99cb8', accent: '#79b39b', metal: '#d9b880' }],
    ['emerald-night', 'Emerald night', 'dark', { bg: '#0e3326', surface: '#144434', ink: '#f4eedc', primary: '#e4c475', secondary: '#9fcbb0', accent: '#d65a6b', metal: '#d6b360' }],
    ['ink-minimal', 'Ink and brass', 'light', { bg: '#ffffff', surface: '#f1f0ec', ink: '#1a1a1a', primary: '#1a1a1a', secondary: '#6b6b6b', accent: '#a9824c', metal: '#b08d57' }],
    ['powder-brass', 'Powder blue and brass', 'light', { bg: '#eef3f7', surface: '#d7e4ed', ink: '#1c2b38', primary: '#2c5272', secondary: '#7e9fb8', accent: '#b5793a', metal: '#a88140' }],
    ['haldi', 'Haldi sunshine', 'light', { bg: '#fff9db', surface: '#ffeb94', ink: '#3a2c00', primary: '#a63d0c', secondary: '#d99a07', accent: '#1b6f6a', metal: '#b98b1d' }],
    ['rose-quartz', 'Rose quartz', 'light', { bg: '#fcf0ef', surface: '#f3d9d7', ink: '#3c2326', primary: '#8f3f4b', secondary: '#c99595', accent: '#5f7a6a', metal: '#b98b73' }],
    ['sindoor-jewel', 'Sindoor jewel', 'jewel', { bg: '#8c1d2a', surface: '#9e2633', ink: '#fff5e6', primary: '#f6d48a', secondary: '#f4b6a0', accent: '#7fd0b0', metal: '#efc66d' }],
    ['indigo-silver', 'Indigo and silver', 'jewel', { bg: '#2a2f6b', surface: '#353b7d', ink: '#f2f3fb', primary: '#e3e6f2', secondary: '#a9b2e6', accent: '#e8a25c', metal: '#c9cedd' }]
  ].map(([id, name, mood, raw]) => { const r = repair(raw); return { id, name, mood, raw, ...r, scheme: classify(r.palette) }; });

  const api = { oklch, toLch, hex2rgb, rgb2hex, contrast, ensureContrast, mix, classify, repair, derive, generate, SCHEMES, RULES, CURATED, hueDist };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CardColor = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Original vector motifs drawn in code (no third-party artwork). Every function returns an SVG string
   centred on (0,0) unless noted; place them with g(x, y, scale, rot). Colours always come from the palette. */
(function (root) {
  const f = n => +n.toFixed(2);
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const g = (x, y, s = 1, r = 0, inner = '', extra = '') => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${f(s)})` : ''}"${extra}>${inner}</g>`;
  const ring = (n, fn, off = 0) => rep(n, i => `<g transform="rotate(${f(off + i * 360 / n)})">${fn(i)}</g>`);
  // petal pointing up from origin
  const petal = (len, w, base = 0) => `M0 ${f(-base)} C${f(w)} ${f(-base - len * .25)} ${f(w * .9)} ${f(-base - len * .72)} 0 ${f(-base - len)} C${f(-w * .9)} ${f(-base - len * .72)} ${f(-w)} ${f(-base - len * .25)} 0 ${f(-base)}Z`;
  const leafPath = (len, w) => `M0 0 C${f(w)} ${f(-len * .2)} ${f(w * .9)} ${f(-len * .7)} 0 ${f(-len)} C${f(-w * .9)} ${f(-len * .7)} ${f(-w)} ${f(-len * .2)} 0 0Z`;

  const M = {};
  M.g = g; M.rep = rep; M.ring = ring; M.petal = petal; M.f = f;

  M.defs = (u, p, o = {}) => `<defs>
<linearGradient id="${u}-foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.metalHi}"/><stop offset=".35" stop-color="${p.metal}"/><stop offset=".55" stop-color="${p.metalLo}"/><stop offset=".8" stop-color="${p.metal}"/><stop offset="1" stop-color="${p.metalHi}"/></linearGradient>
<linearGradient id="${u}-foilv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.metalHi}"/><stop offset=".5" stop-color="${p.metal}"/><stop offset="1" stop-color="${p.metalLo}"/></linearGradient>
<radialGradient id="${u}-glow" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="${p.dark ? p.surface : '#ffffff'}" stop-opacity="${p.dark ? .9 : .7}"/><stop offset="1" stop-color="${p.bg}" stop-opacity="0"/></radialGradient>
<radialGradient id="${u}-flame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff7cf"/><stop offset=".5" stop-color="#ffc94a"/><stop offset="1" stop-color="#f07a1a"/></radialGradient>
<filter id="${u}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 ${p.dark ? 1 : 0} 0 0 0 0 ${p.dark ? 1 : 0} 0 0 0 0 ${p.dark ? 1 : 0} 0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<clipPath id="${u}-card"><rect width="1000" height="1400"/></clipPath>
</defs>`;
  M.metal = (u, o) => o.foil === false ? null : `url(#${u}-foil)`;
  M.grain = (u, o) => o.texture === false ? '' : `<rect width="1000" height="1400" fill="#808080" filter="url(#${u}-grain)" opacity="${o.grainOpacity ?? .07}"/>`;

  // ---------- mandala ----------
  M.mandala = (r, p, m, detail = 1) => {
    const mc = m || p.metal;
    return [
      ring(16, () => `<path d="${petal(r * .42, r * .11, r * .56)}" fill="${p.soft}" stroke="${mc}" stroke-width="${f(r * .008)}"/>`),
      ring(16, () => `<path d="${petal(r * .34, r * .07, r * .62)}" fill="none" stroke="${mc}" stroke-width="${f(r * .006)}"/>`, 11.25),
      ring(32, () => `<circle cy="${f(-r * 1.0)}" r="${f(r * .016)}" fill="${mc}"/>`, 5.6),
      `<circle r="${f(r * .56)}" fill="${p.bg}" stroke="${mc}" stroke-width="${f(r * .012)}"/>`,
      `<circle r="${f(r * .515)}" fill="none" stroke="${mc}" stroke-width="${f(r * .004)}" stroke-dasharray="${f(r * .01)} ${f(r * .02)}"/>`,
      detail ? ring(24, () => `<path d="${petal(r * .2, r * .05, r * .28)}" fill="${p.tint}" stroke="${mc}" stroke-width="${f(r * .005)}"/>`) : '',
      ring(12, () => `<path d="${petal(r * .3, r * .085, 0)}" fill="${mc}" opacity=".9"/>`),
      ring(12, () => `<path d="${petal(r * .2, r * .05, r * .02)}" fill="${p.primary}"/>`, 15),
      `<circle r="${f(r * .09)}" fill="${p.bg}" stroke="${mc}" stroke-width="${f(r * .01)}"/><circle r="${f(r * .045)}" fill="${p.accent}"/>`,
      ring(8, () => `<circle cy="${f(-r * .45)}" r="${f(r * .02)}" fill="${p.accent}"/>`, 22.5)
    ].join('');
  };

  // ---------- lotus ----------
  M.lotus = (s, p, m) => {
    const mc = m || p.metal;
    return g(0, 0, s, 0, [
      `<path d="M-120 0 Q-60 -30 0 -8 Q60 -30 120 0 Q60 14 0 10 Q-60 14 -120 0Z" fill="${p.secondary}" opacity=".55"/>`,
      `<g transform="rotate(-62)"><path d="${petal(95, 26)}" fill="${p.soft}" stroke="${mc}" stroke-width="1.6"/></g>`,
      `<g transform="rotate(62)"><path d="${petal(95, 26)}" fill="${p.soft}" stroke="${mc}" stroke-width="1.6"/></g>`,
      `<g transform="rotate(-34)"><path d="${petal(118, 30)}" fill="${p.tint}" stroke="${mc}" stroke-width="1.6"/></g>`,
      `<g transform="rotate(34)"><path d="${petal(118, 30)}" fill="${p.tint}" stroke="${mc}" stroke-width="1.6"/></g>`,
      `<g transform="rotate(-14)"><path d="${petal(132, 30)}" fill="${p.primary}" opacity=".85"/></g>`,
      `<g transform="rotate(14)"><path d="${petal(132, 30)}" fill="${p.primary}" opacity=".85"/></g>`,
      `<path d="${petal(150, 32)}" fill="${p.primary}" stroke="${mc}" stroke-width="1.6"/>`,
      `<path d="M0 -12 L0 -120" stroke="${mc}" stroke-width="1.4" opacity=".7"/>`,
      rep(5, i => `<circle cx="${(i - 2) * 9}" cy="-6" r="3.2" fill="${p.accent}"/>`)
    ].join(''));
  };

  // ---------- paisley (kalka) ----------
  M.paisley = (s, p, m) => {
    const mc = m || p.metal;
    const outer = 'M0 60 C-42 60 -55 12 -34 -22 C-18 -48 18 -58 28 -86 C46 -52 48 -12 36 20 C27 45 16 60 0 60Z';
    return g(0, 0, s, 0, [
      `<path d="${outer}" fill="${p.soft}" stroke="${mc}" stroke-width="2.4"/>`,
      `<g transform="scale(.78) translate(2 6)"><path d="${outer}" fill="none" stroke="${mc}" stroke-width="1.4" stroke-dasharray="2 4"/></g>`,
      `<g transform="scale(.55) translate(3 14)"><path d="${outer}" fill="${p.primary}"/></g>`,
      `<circle cx="0" cy="24" r="9" fill="${p.bg}" stroke="${mc}" stroke-width="1.6"/><circle cx="0" cy="24" r="4" fill="${p.accent}"/>`,
      rep(7, i => { const a = -1.9 + i * .52; return `<circle cx="${f(Math.cos(a) * 22)}" cy="${f(26 + Math.sin(a) * 22)}" r="2.4" fill="${mc}"/>`; })
    ].join(''));
  };

  // ---------- marigold + toran ----------
  M.marigold = (r, c, d) => `<circle r="${f(r)}" fill="${d}"/>${ring(12, () => `<circle cy="${f(-r * .62)}" r="${f(r * .42)}" fill="${c}"/>`)}${ring(8, () => `<circle cy="${f(-r * .3)}" r="${f(r * .32)}" fill="${d}" opacity=".55"/>`, 20)}<circle r="${f(r * .22)}" fill="${d}"/>`;
  M.mangoLeaf = (len, c, vein) => `<path d="M0 0 C${f(len * .28)} ${f(len * .2)} ${f(len * .26)} ${f(len * .72)} 0 ${f(len)} C${f(-len * .2)} ${f(len * .7)} ${f(-len * .24)} ${f(len * .22)} 0 0Z" fill="${c}"/><path d="M0 2 Q2 ${f(len * .5)} 0 ${f(len * .95)}" stroke="${vein}" stroke-width="1.2" fill="none" opacity=".6"/>`;
  M.toran = (x1, x2, y, p, o = {}) => {
    const n = o.n || 9, w = x2 - x1, mg1 = o.c1 || p.secondary, mg2 = o.c2 || p.primary;
    let s = `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 26} ${x2} ${y}" stroke="${p.metal}" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n, x = x1 + w * t, yy = y + Math.sin(t * Math.PI) * 26;
      const len = (i % 2 ? 4 : 6) + (o.longCentre && Math.abs(t - .5) < .12 ? 2 : 0);
      s += g(x + w / n / 2, yy, 1, 0, M.mangoLeaf(58, p.dark ? '#3e8a4f' : '#4c7d33', '#d9e8b5'), '');
      s += rep(len, k => g(x, yy + 14 + k * 21, 1, 0, M.marigold(11, k % 2 ? mg1 : mg2, k % 2 ? mg2 : '#8a3a06')));
      s += `<path d="M${f(x)} ${f(yy + 14 + len * 21)} l0 10" stroke="${p.metal}" stroke-width="2"/>${g(x, yy + 30 + len * 21, 1, 0, `<path d="M-6 0 L0 12 L6 0Z" fill="${p.metal}"/>`)}`;
    }
    return s;
  };

  M.bell = (s, c, hi) => g(0, 0, s, 0, `<path d="M0 -34 V-8" stroke="${c}" stroke-width="2"/><circle cy="-36" r="4" fill="none" stroke="${c}" stroke-width="2"/><path d="M-18 22 C-18 -4 -10 -10 0 -10 C10 -10 18 -4 18 22 L22 26 H-22Z" fill="${c}"/><path d="M-10 18 C-10 0 -6 -4 0 -5" stroke="${hi}" stroke-width="3" fill="none" opacity=".7"/><circle cy="30" r="5" fill="${c}"/>`);

  M.diya = (s, p, u) => g(0, 0, s, 0, `<g class="fl"><ellipse cy="-30" rx="9" ry="22" fill="url(#${u}-flame)"/><ellipse cy="-24" rx="3.5" ry="9" fill="#fffbe8"/></g><path d="M-44 -4 Q0 6 44 -4 Q38 26 0 28 Q-38 26 -44 -4Z" fill="${p.metal}"/><path d="M-44 -4 Q0 6 44 -4 Q0 -14 -44 -4Z" fill="${p.metalLo}"/><path d="M-30 10 Q0 18 30 10" stroke="${p.metalHi}" stroke-width="2" fill="none"/><ellipse cy="30" rx="18" ry="4" fill="${p.metalLo}"/>`);

  // ---------- architecture ----------
  M.roundArch = (x, y, w, h) => `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`;
  // Mughal multifoil (cusped) arch: little lobes along a pointed arch
  M.cuspedArch = (x, y, w, h, lobes = 9) => {
    const cx = x + w / 2, r = w / 2, top = y, spring = y + r * 1.15;
    const pts = [];
    for (let i = 0; i <= lobes; i++) {
      const t = i / lobes, a = Math.PI * (1 - t);
      const px = cx + Math.cos(a) * r, py = spring - Math.sin(a) * (spring - top) - (Math.abs(t - .5) < .5 / lobes + .001 ? r * .1 : 0) * 0;
      pts.push([px, py]);
    }
    let d = `M${x} ${y + h} V${f(spring)}`;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], ch = Math.hypot(bx - ax, by - ay);
      d += ` A${f(ch * .55)} ${f(ch * .55)} 0 0 1 ${f(bx)} ${f(by)}`;
    }
    return d + ` V${y + h} Z`;
  };
  M.ogeeTop = (cx, y, w, h) => `M${cx - w / 2} ${y + h} C${cx - w / 2} ${y + h * .35} ${cx - w * .06} ${y + h * .45} ${cx} ${y} C${cx + w * .06} ${y + h * .45} ${cx + w / 2} ${y + h * .35} ${cx + w / 2} ${y + h}Z`;

  // South Indian gopuram (temple gateway tower), base centre at (0,0), height h
  M.gopuram = (w, h, p, m) => {
    const tiers = 6, th = h * .78 / tiers; let s = '';
    for (let i = 0; i < tiers; i++) {
      const wb = w * (1 - i * .13), wt = w * (1 - (i + 1) * .13), y0 = -i * th;
      s += `<path d="M${f(-wb / 2)} ${f(y0)} L${f(-wt / 2)} ${f(y0 - th)} H${f(wt / 2)} L${f(wb / 2)} ${f(y0)}Z" fill="${i % 2 ? p.surface : p.soft}" stroke="${m}" stroke-width="2"/>`;
      s += `<rect x="${f(-wb / 2 - 4)}" y="${f(y0 - 5)}" width="${f(wb + 8)}" height="7" rx="2" fill="${m}"/>`;
      const niches = Math.max(3, 7 - i);
      s += rep(niches, k => { const nx = -wt / 2 + 14 + k * (wt - 28) / (niches - 1); return `<path d="${M.roundArch(f(nx - 7), f(y0 - th * .8), 14, th * .6)}" fill="${p.primary}" opacity=".75"/>`; });
    }
    const topY = -tiers * th, sw = w * .3;
    s += `<path d="M${f(-sw)} ${f(topY)} Q${f(-sw)} ${f(topY - h * .16)} 0 ${f(topY - h * .17)} Q${f(sw)} ${f(topY - h * .16)} ${f(sw)} ${f(topY)}Z" fill="${p.primary}" stroke="${m}" stroke-width="2.5"/>`;
    s += rep(5, k => { const kx = -sw * .8 + k * sw * .4; return `<path d="M${f(kx)} ${f(topY - h * .13)} q-6 -10 0 -26 q6 16 0 26Z" fill="${m}"/><circle cx="${f(kx)}" cy="${f(topY - h * .13 - 28)}" r="3" fill="${m}"/>`; });
    return s;
  };

  // ---------- kolam (pulli kolam: dots with looping lines) ----------
  M.kolam = (n, gap, p, c) => {
    let dots = '', loops = '';
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      if (Math.abs(i) + Math.abs(j) > n) continue;
      const x = (i - j) * gap / 2 * 1.0, y = (i + j) * gap / 2;
      dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(gap * .07)}" fill="${c}"/>`;
      if ((Math.abs(i) + Math.abs(j)) % 2 === n % 2) loops += `<rect x="${f(x - gap * .42)}" y="${f(y - gap * .42)}" width="${f(gap * .84)}" height="${f(gap * .84)}" rx="${f(gap * .34)}" transform="rotate(45 ${f(x)} ${f(y)})" fill="none" stroke="${c}" stroke-width="${f(gap * .055)}"/>`;
    }
    const R = n * gap * .5 + gap * .55;
    const tips = ring(4, () => `<path d="M0 ${f(-R + gap * .1)} c${f(gap * .5)} ${f(-gap * .2)} ${f(gap * .5)} ${f(-gap * .9)} 0 ${f(-gap * 1.05)} c${f(-gap * .5)} ${f(gap * .15)} ${f(-gap * .5)} ${f(gap * .85)} 0 ${f(gap * 1.05)}Z" fill="none" stroke="${c}" stroke-width="${f(gap * .055)}"/>`);
    return `<g transform="rotate(0)">${loops}${tips}${dots}</g>`;
  };

  // ---------- peacock feather, pointing up ----------
  M.feather = (len, p, m) => {
    let barbs = '';
    for (let i = 0; i < 26; i++) {
      const t = i / 26, y = -len * .15 - t * len * .7, w = Math.sin(t * Math.PI * .95 + .2) * len * .2 + 6;
      barbs += `<path d="M0 ${f(y)} q${f(w * .6)} ${f(-w * .25)} ${f(w)} ${f(-w * .55)}" stroke="${p.secondary}" stroke-width="1.3" fill="none" opacity=".8"/><path d="M0 ${f(y)} q${f(-w * .6)} ${f(-w * .25)} ${f(-w)} ${f(-w * .55)}" stroke="${p.secondary}" stroke-width="1.3" fill="none" opacity=".8"/>`;
    }
    const ey = -len * .8;
    return `<path d="M0 0 Q4 ${f(-len * .5)} 0 ${f(-len * .95)}" stroke="${m}" stroke-width="2.6" fill="none"/>${barbs}
<ellipse cy="${f(ey)}" rx="${f(len * .13)}" ry="${f(len * .17)}" fill="${p.secondary}"/><ellipse cy="${f(ey + len * .015)}" rx="${f(len * .1)}" ry="${f(len * .13)}" fill="${m}"/><ellipse cy="${f(ey + len * .03)}" rx="${f(len * .07)}" ry="${f(len * .09)}" fill="${p.accent}"/><ellipse cy="${f(ey + len * .035)}" rx="${f(len * .04)}" ry="${f(len * .055)}" fill="${p.dark ? p.bg : p.ink}"/>`;
  };

  // ---------- botanical ----------
  M.sprig = (len, p, o = {}) => {
    const c = o.c || p.secondary, c2 = o.c2 || p.primary, n = o.n || 7, bend = o.bend ?? .18;
    let s = `<path d="M0 0 Q${f(len * bend)} ${f(-len * .5)} 0 ${f(-len)}" stroke="${c}" stroke-width="${f(len * .012 + 1)}" fill="none"/>`;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), x = 2 * (1 - t) * t * len * bend, y = -len * t, side = i % 2 ? 1 : -1, ll = len * (.2 - t * .08);
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${side * (48 - t * 18)})"><path d="${leafPath(ll, ll * .28)}" fill="${i % 3 === 0 ? c2 : c}" opacity="${i % 3 === 0 ? .85 : 1}"/><path d="M0 0 L0 ${f(-ll * .9)}" stroke="${p.bg}" stroke-width="1" opacity=".5"/></g>`;
    }
    if (o.buds !== false) s += `<circle cx="0" cy="${f(-len - 6)}" r="${f(len * .03 + 2)}" fill="${o.bud || p.accent}"/>`;
    return s;
  };
  M.bloom = (r, c1, c2, centre) => ring(6, () => `<path d="${petal(r, r * .55)}" fill="${c1}"/>`) + ring(6, () => `<path d="${petal(r * .7, r * .4)}" fill="${c2}"/>`, 30) + `<circle r="${f(r * .22)}" fill="${centre}"/>` + ring(8, () => `<circle cy="${f(-r * .32)}" r="${f(r * .05)}" fill="${centre}"/>`);
  M.rose = (r, c, d) => `<circle r="${f(r)}" fill="${c}"/>` + rep(4, k => `<path d="M${f(-r * (.85 - k * .18))} ${f(r * .1)} A${f(r * (.85 - k * .18))} ${f(r * (.8 - k * .18))} 0 1 1 ${f(r * (.6 - k * .15))} ${f(r * (.5 - k * .1))}" stroke="${d}" stroke-width="${f(r * .07)}" fill="none" opacity=".55" transform="rotate(${k * 70})"/>`).replace(/$/, '');

  M.corner = (s, c) => g(0, 0, s, 0, `<path d="M0 0 H120 M0 0 V120" stroke="${c}" stroke-width="2"/><path d="M14 14 H90 M14 14 V90" stroke="${c}" stroke-width="1"/><path d="M14 14 C50 14 60 40 40 52 C26 60 18 46 30 40 C40 35 46 46 40 50" stroke="${c}" stroke-width="1.6" fill="none"/><path d="M14 14 C14 50 40 60 52 40 C60 26 46 18 40 30 C35 40 46 46 50 40" stroke="${c}" stroke-width="1.6" fill="none"/><circle cx="14" cy="14" r="4" fill="${c}"/><path d="M90 14 l10 -6 l10 6 l-10 6Z M14 90 l-6 10 l6 10 l6 -10Z" fill="${c}"/>`);

  M.fan = (r, c, n = 13) => `<path d="M${-r} 0 A${r} ${r} 0 0 1 ${r} 0" stroke="${c}" stroke-width="2" fill="none"/><path d="M${f(-r * .7)} 0 A${f(r * .7)} ${f(r * .7)} 0 0 1 ${f(r * .7)} 0" stroke="${c}" stroke-width="1.2" fill="none"/>` + rep(n, i => { const a = Math.PI * i / (n - 1); return `<line x1="${f(-Math.cos(a) * r * .18)}" y1="${f(-Math.sin(a) * r * .18)}" x2="${f(-Math.cos(a) * r)}" y2="${f(-Math.sin(a) * r)}" stroke="${c}" stroke-width="${i % 2 ? 1 : 1.8}"/>`; }) + `<path d="M${f(-r * .18)} 0 A${f(r * .18)} ${f(r * .18)} 0 0 1 ${f(r * .18)} 0Z" fill="${c}"/>`;

  // ---------- elephant (side view, facing right), feet at y=0, ~200 wide ----------
  M.elephant = (p, body, deco) => `
<path d="M-92 -70 C-100 -120 -50 -150 10 -146 C50 -144 70 -130 84 -112 C108 -118 130 -96 128 -64 C126 -40 118 -18 124 4 C126 14 116 16 112 6 C104 -14 104 -34 100 -50 C96 -40 92 -30 88 -22 L88 0 H66 L64 -30 C40 -26 0 -26 -30 -30 L-34 0 H-56 L-60 -34 C-74 -40 -86 -52 -92 -70Z" fill="${body}"/>
<path d="M-90 -76 C-100 -74 -108 -60 -104 -44" stroke="${body}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M44 -132 C30 -120 28 -86 46 -70 C60 -60 74 -78 72 -100" fill="${p.dark ? p.surface : p.shade}" opacity=".9"/>
<circle cx="98" cy="-94" r="3.2" fill="${p.dark ? p.bg : '#fff'}"/>
<path d="M118 -40 q10 6 4 14" stroke="${p.dark ? p.bg : '#fff'}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-40 -132 C-10 -140 30 -138 40 -128 L46 -64 C20 -52 -24 -52 -48 -62Z" fill="${deco}"/>
<path d="M-48 -62 C-24 -52 20 -52 46 -64" stroke="${p.metal}" stroke-width="3" fill="none"/>
${rep(6, i => `<circle cx="${-38 + i * 16}" cy="${-56 + (i === 0 || i === 5 ? -3 : 0)}" r="4.5" fill="${p.metal}"/>`)}
<path d="M-24 -118 h52 M-26 -96 h58 M-30 -76 h68" stroke="${p.metal}" stroke-width="1.5" stroke-dasharray="4 5" opacity=".9"/>
<path d="M84 -112 C96 -128 112 -126 120 -112 L112 -100 C104 -108 96 -108 90 -100Z" fill="${p.metal}"/>
<circle cx="104" cy="-116" r="4" fill="${p.accent}"/>`;

  // ---------- kalash with mango leaves and coconut ----------
  M.kalash = (s, p, m) => g(0, 0, s, 0, `
${rep(7, i => g(0, -118, 1, -75 + i * 25, `<path d="M0 0 C16 -20 14 -70 0 -96 C-14 -70 -16 -20 0 0Z" fill="${i % 2 ? '#3f7d34' : '#56943f'}"/><path d="M0 -4 L0 -90" stroke="#cfe3a8" stroke-width="1.4"/>`))}
<ellipse cy="-150" rx="34" ry="44" fill="#8a5a2b"/><path d="M-26 -176 Q0 -200 26 -176" stroke="#b98a52" stroke-width="5" fill="none"/>${rep(5, k => `<path d="M${-20 + k * 10} -186 q2 -14 0 -22" stroke="#b98a52" stroke-width="2" fill="none"/>`)}
<path d="M-38 -112 H38 L30 -96 H-30Z" fill="${m}"/>
<path d="M-30 -96 C-96 -80 -96 10 -40 26 H40 C96 10 96 -80 30 -96Z" fill="${m}"/>
<path d="M-30 -96 C-96 -80 -96 10 -40 26 H-10 C-60 0 -66 -70 -20 -96Z" fill="${p.metalLo}" opacity=".45"/>
<path d="M-70 -34 H70" stroke="${p.primary}" stroke-width="10"/><path d="M-72 -46 H72 M-72 -22 H72" stroke="${p.metalHi}" stroke-width="2"/>
${rep(9, i => `<circle cx="${-56 + i * 14}" cy="-34" r="3" fill="${p.accent}"/>`)}
<path d="M0 -72 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0" fill="${p.primary}"/>
<path d="M-42 26 H42 L50 40 H-50Z" fill="${p.metalLo}"/>`);

  // ---------- kuthuvilakku (brass standing lamp), base at 0 ----------
  M.lamp = (s, p, u) => g(0, 0, s, 0, `
<ellipse cy="-6" rx="70" ry="14" fill="${p.metalLo}"/><path d="M-70 -6 Q-66 -40 -18 -48 H18 Q66 -40 70 -6Z" fill="url(#${u}-foilv)"/>
<rect x="-7" y="-250" width="14" height="204" fill="url(#${u}-foilv)"/>
${rep(4, k => `<ellipse cy="${-80 - k * 46}" rx="${16 - k}" ry="7" fill="${p.metal}"/><ellipse cy="${-84 - k * 46}" rx="${11 - k}" ry="3" fill="${p.metalHi}"/>`)}
<path d="M-64 -262 Q0 -232 64 -262 Q54 -238 0 -232 Q-54 -238 -64 -262Z" fill="${p.metal}"/><path d="M-64 -262 Q0 -280 64 -262 Q0 -250 -64 -262Z" fill="${p.metalLo}"/>
${[-52, -26, 0, 26, 52].map((x, i) => `<g class="fl" style="animation-delay:-${i * .23}s"><ellipse cx="${x}" cy="${-284 + Math.abs(x) * .12}" rx="7" ry="17" fill="url(#${u}-flame)"/><ellipse cx="${x}" cy="${-280 + Math.abs(x) * .12}" rx="2.6" ry="7" fill="#fffbe8"/></g>`).join('')}
<path d="M0 -296 C-14 -310 -12 -332 0 -350 C12 -332 14 -310 0 -296Z" fill="${p.metal}"/><circle cy="-356" r="6" fill="${p.metalHi}"/>`);

  M.bananaLeaf = (len, c, mid) => {
    const w = len * .16;
    let veins = '';
    for (let i = 1; i < 16; i++) { const y = -len * i / 16, ww = Math.sin(i / 16 * Math.PI) * w * .95; veins += `<path d="M0 ${f(y)} q${f(ww * .5)} ${f(-6)} ${f(ww)} ${f(-14)} M0 ${f(y)} q${f(-ww * .5)} ${f(-6)} ${f(-ww)} ${f(-14)}" stroke="${mid}" stroke-width="1.2" fill="none" opacity=".45"/>`; }
    return `<path d="M0 0 C${f(w * 1.3)} ${f(-len * .2)} ${f(w * 1.1)} ${f(-len * .8)} 0 ${f(-len)} C${f(-w * 1.1)} ${f(-len * .8)} ${f(-w * 1.3)} ${f(-len * .2)} 0 0Z" fill="${c}"/>${veins}<path d="M0 0 L0 ${f(-len * .98)}" stroke="${mid}" stroke-width="3"/>`;
  };

  M.crescent = (r, c) => `<path d="M0 ${-r} A${r} ${r} 0 1 0 0 ${r} A${f(r * .78)} ${f(r * .9)} 0 1 1 0 ${-r}Z" fill="${c}"/>`;
  M.star4 = (r, c) => `<path class="tw" style="animation-delay:-${(r * 7.3 % 4).toFixed(1)}s" d="M0 ${-r} Q${f(r * .12)} ${f(-r * .12)} ${r} 0 Q${f(r * .12)} ${f(r * .12)} 0 ${r} Q${f(-r * .12)} ${f(r * .12)} ${-r} 0 Q${f(-r * .12)} ${f(-r * .12)} 0 ${-r}Z" fill="${c}"/>`;
  M.pampas = (len, c) => {
    let s = `<path d="M0 0 Q${f(len * .12)} ${f(-len * .5)} ${f(len * .05)} ${f(-len)}" stroke="${c}" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < 40; i++) { const t = .35 + i / 40 * .65, x = len * .12 * 2 * (1 - t) * t + len * .05 * t * t, y = -len * t, side = i % 2 ? 1 : -1, l = len * .12 * Math.sin(t * Math.PI); s += `<path d="M${f(x)} ${f(y)} q${f(side * l * .6)} ${f(-l * .2)} ${f(side * l)} ${f(-l * .7)}" stroke="${c}" stroke-width="1.1" fill="none" opacity=".7"/>`; }
    return s;
  };
  M.rangoli = (r, p, m) => [
    ring(8, () => `<path d="${petal(r * .5, r * .16, r * .45)}" fill="${p.primary}"/>`),
    ring(8, () => `<path d="${petal(r * .35, r * .1, r * .5)}" fill="${p.secondary}"/>`, 22.5),
    ring(16, () => `<circle cy="${f(-r * 1.02)}" r="${f(r * .035)}" fill="${p.accent}"/>`),
    `<circle r="${f(r * .45)}" fill="${p.soft}"/>`,
    ring(8, () => `<path d="${petal(r * .4, r * .12)}" fill="${m}"/>`, 22.5),
    ring(8, () => `<path d="${petal(r * .3, r * .09)}" fill="${p.accent}"/>`),
    `<circle r="${f(r * .1)}" fill="${p.bg}"/>`
  ].join('');
  M.wreath = (r, p, o = {}) => {
    let s = '';
    for (let i = 0; i < 18; i++) { const a = i * 20; s += `<g transform="rotate(${a}) translate(0 ${-r}) rotate(${i % 2 ? 70 : 110})"><path d="${leafPath(r * .2, r * .06)}" fill="${i % 3 ? p.secondary : p.primary}" opacity="${i % 3 ? 1 : .75}"/></g>`; }
    s += `<circle r="${r}" fill="none" stroke="${p.secondary}" stroke-width="2"/>`;
    [[-60, 1.3], [-35, .8], [205, 1.2], [235, .8], [150, .6], [20, .6]].forEach(([a, k]) => { const x = Math.sin(a * Math.PI / 180) * r, y = -Math.cos(a * Math.PI / 180) * r; s += g(x, y, k, a, M.bloom(r * .09, p.soft, p.tint, p.accent)); });
    return s;
  };
  M.divider = (w, c, a) => `<path d="M${-w / 2} 0 H-18 M18 0 H${w / 2}" stroke="${c}" stroke-width="1.5"/><path d="M0 -9 L9 0 L0 9 L-9 0Z" fill="${a || c}"/><circle cx="-26" r="2.5" fill="${c}"/><circle cx="26" r="2.5" fill="${c}"/>`;

  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.CardMotifs = M;
})(typeof window !== 'undefined' ? window : globalThis);

/* Wedding card stencils. Each stencil = layout + motifs + type pairing, painted only with palette roles,
   so any swatch can be dropped onto any stencil. Card is 1000 x 1400 (5 x 7 in, 200 dpi at 1x). */
(function (root) {
  const isNode = typeof module !== 'undefined' && module.exports;
  const M = isNode ? require('./motifs.js') : root.CardMotifs;
  const C = isNode ? require('./color.js') : root.CardColor;
  const WID = isNode ? require('./widths.json') : root.CardWidths;
  const { g, rep, ring, f } = M;
  // A(): wrap a motif so the animated view can move it (classes are inert in static exports)
  const A = (cls, inner, delay) => `<g class="${cls}"${delay != null ? ` style="animation-delay:${delay}s"` : ''}>${inner}</g>`;

  // ---------- fonts (all SIL Open Font License, Google Fonts) ----------
  const FONTS = {
    cinzel: ['Cinzel', 500, 'normal', 'Cinzel-500'], cinzelB: ['Cinzel', 700, 'normal', 'Cinzel-700'],
    corm: ['Cormorant Garamond', 500, 'normal', 'CormorantGaramond-500'], cormI: ['Cormorant Garamond', 500, 'italic', 'CormorantGaramond-500i'], cormB: ['Cormorant Garamond', 600, 'normal', 'CormorantGaramond-600'],
    vibes: ['Great Vibes', 400, 'normal', 'GreatVibes-400'], pinyon: ['Pinyon Script', 400, 'normal', 'PinyonScript-400'],
    play: ['Playfair Display', 600, 'normal', 'PlayfairDisplay-600'], playI: ['Playfair Display', 500, 'italic', 'PlayfairDisplay-500i'],
    italiana: ['Italiana', 400, 'normal', 'Italiana-400'], marcellus: ['Marcellus', 400, 'normal', 'Marcellus-400'],
    jos: ['Josefin Sans', 300, 'normal', 'JosefinSans-300'], josB: ['Josefin Sans', 600, 'normal', 'JosefinSans-600'],
    tamil: ['Tiro Tamil', 400, 'normal', 'TiroTamil-400'], deva: ['Tiro Devanagari Hindi', 400, 'normal', 'TiroDevanagariHindi-400']
  };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const measure = (str, font, size, ls = 0) => {
    const w = WID[FONTS[font][3]]; let t = 0, n = 0;
    for (const ch of str) { const c = ch.codePointAt(0); t += c >= 32 && c < 127 ? w[c - 32] : (c >= 0x0300 && c <= 0x036f) || (c >= 0x200b && c <= 0x200d) ? 0 : 0.62; n++; }
    return t * size + ls * size * Math.max(0, n - 1);
  };
  // one line of text, shrunk to fit max width
  function T(str, x, y, o) {
    if (!str) return '';
    const font = o.font || 'corm', [fam, wt, st] = FONTS[font];
    let s = o.upper ? String(str).toUpperCase() : String(str), size = o.size || 32, ls = o.ls || 0;
    if (o.max) { const w = measure(s, font, size, ls); if (w > o.max) size = size * o.max / w; }
    return `<text x="${f(x)}" y="${f(y)}" font-family="'${fam}','Tiro Tamil','Tiro Devanagari Hindi',serif" font-weight="${wt}" font-style="${st}" font-size="${f(size)}"${ls ? ` letter-spacing="${f(ls * size)}"` : ''} text-anchor="${o.anchor || 'middle'}" fill="${o.fill}"${o.op ? ` opacity="${o.op}"` : ''}>${esc(s)}</text>`;
  }
  function wrap(str, font, size, max, ls = 0) {
    const words = String(str).split(/\s+/).filter(Boolean), lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (measure(t, font, size, ls) > max && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }
  function P(str, x, y, o) {
    if (!str) return { svg: '', h: 0 };
    let size = o.size, lines = wrap(str, o.font, size, o.max, o.ls), maxL = o.lines || 3;
    while (lines.length > maxL && size > 12) { size *= .93; lines = wrap(str, o.font, size, o.max, o.ls); }
    const lh = size * (o.lh || 1.3);
    return { svg: lines.map((l, i) => T(l, x, y + i * lh, { ...o, size, max: o.max })).join(''), h: lines.length * lh };
  }

  // ---------- the text stack every stencil shares; cfg tunes fonts, sizes and colours ----------
  // shrink the whole stack uniformly until it ends above cfg.bottom
  function stack(d, p, x, y, cfg = {}) {
    const bottom = cfg.bottom || 1320; let k = 1, r;
    for (let i = 0; i < 6; i++) { r = stackOnce(d, p, x, y, cfg, k); if (r.y <= bottom) break; k *= Math.max(.85, (bottom - y) / (r.y - y)); }
    return r;
  }
  function stackOnce(d, p, x, y, cfg, k) {
    const w = cfg.w || 700, anchor = cfg.anchor || 'middle', out = [];
    const c = { head: p.primary, intro: p.ink, names: p.primary, join: p.metal === p.bg ? p.primary : p.secondary, body: p.ink, date: p.primary, ...cfg.colors };
    // joiner sits between names: it is decorative, so we only need it visible against the background
    if (C.contrast(c.join, p.bg) < 2.2) c.join = p.primary;
    const F = { head: 'cinzel', intro: 'cormI', names: 'vibes', join: 'pinyon', body: 'corm', date: 'cinzel', venue: 'cormB', ...cfg.fonts };
    const S = { head: 26, intro: 30, names: 116, join: 64, body: 30, date: 30, venue: 34, small: 24, ...cfg.sizes };
    for (const key in S) S[key] *= k;
    const gap = (cfg.gap || 1) * k;
    const push = (s, h) => { out.push(s); y += h * gap; };
    if (d.invocation && cfg.invocation !== false) { push(T(d.invocation, x, y, { font: F.head, size: S.head, ls: .18, upper: true, fill: c.head, max: w, anchor }), S.head * 1.2); if (cfg.headDivider !== false) { push(g(x, y, 1, 0, M.divider(Math.min(260, w * .4), p.metal, p.accent), ' class="lf"'), 46); } else y += 18; }
    if (d.intro) push(P(d.intro, x, y, { font: F.intro, size: S.intro, max: w, fill: c.intro, anchor, lines: 2 }).svg, S.intro * 1.3 * (wrap(d.intro, F.intro, S.intro, w).length > 1 ? 2 : 1) + 20);
    y += S.names * .55;
    if ((cfg.names || 'stack') === 'stack') {
      push(T(d.bride, x, y, { font: F.names, size: S.names, max: w, fill: c.names, anchor }), S.names * .78);
      push(T(d.join, x, y, { font: F.join, size: S.join, fill: c.join, anchor }), S.join * .55 + S.names * .5);
      push(T(d.groom, x, y, { font: F.names, size: S.names, max: w, fill: c.names, anchor }), S.names * .5 + 30);
    } else {
      push(T(`${d.bride} ${d.join} ${d.groom}`, x, y, { font: F.names, size: S.names, max: w, fill: c.names, anchor, ls: cfg.namesLs || 0, upper: cfg.namesUpper }), S.names * .5 + 34);
    }
    if (d.message) { const m = P(d.message, x, y, { font: F.body, size: S.body, max: w * .92, fill: c.body, anchor, lines: 3 }); push(m.svg, m.h + 16); }
    if (cfg.midDivider !== false) push(g(x, y, 1, 0, M.divider(Math.min(220, w * .35), p.metal), ' class="lf"'), 44);
    push(T(d.date, x, y + S.date * .3, { font: F.date, size: S.date, ls: .12, upper: true, fill: c.date, max: w, anchor }), S.date * 1.6);
    if (d.time) push(T(d.time, x, y, { font: F.body, size: S.body, fill: c.body, max: w, anchor }), S.body * 1.5);
    if (d.venue) push(T(d.venue, x, y, { font: F.venue, size: S.venue, fill: c.body, max: w, anchor }), S.venue * 1.25);
    if (d.city) push(T(d.city, x, y, { font: F.body, size: S.body * .92, fill: c.body, max: w, anchor, op: .9 }), S.body * 1.5);
    if (d.rsvp && cfg.rsvp !== false) push(T(d.rsvp, x, y + 10, { font: F.date, size: S.small * .85, ls: .14, upper: true, fill: c.date, max: w, anchor, op: .9 }), S.small * 2);
    return { svg: out.join(''), y };
  }

  const frame = (p, m, inset = 40, double = true) => `<rect x="${inset}" y="${inset}" width="${1000 - inset * 2}" height="${1400 - inset * 2}" fill="none" stroke="${m}" stroke-width="3"/>` + (double ? `<rect x="${inset + 14}" y="${inset + 14}" width="${1000 - inset * 2 - 28}" height="${1400 - inset * 2 - 28}" fill="none" stroke="${m}" stroke-width="1.2"/>` : '');
  const rand = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- stencils ----------
  const S = [];
  const def = (o) => S.push(o);
  const F_ALL = ['invocation', 'intro', 'bride', 'join', 'groom', 'message', 'date', 'time', 'venue', 'city', 'rsvp'];

  def({ id: 'royal-mandala', name: 'Royal mandala', cat: 'Traditional', fields: F_ALL, palettes: ['kumkum-gold', 'ivory-temple', 'plum-champagne', 'emerald-night', 'sindoor-jewel', 'marigold-mehendi'],
    toggles: { mandala: 'Mandala', border: 'Border', lotus: 'Lotus' },
    render(d, p, o, u, m) {
      return (o.mandala !== false ? g(500, 40, 1, 0, A('a-spin', M.mandala(400, p, m)), ` opacity="${p.dark ? .9 : .85}"`) : '') +
        `<rect x="0" y="0" width="1000" height="1400" fill="url(#${u}-glow)" opacity=".5"/>` +
        (o.border !== false ? frame(p, m, 36) : '') +
        stack(d, p, 500, o.mandala !== false ? 470 : 260, { w: 700, bottom: o.lotus !== false ? 1230 : 1300 }).svg +
        (o.lotus !== false ? g(500, 1330, .62, 0, A('a-bob', M.lotus(1, p, m))) : '');
    } });

  def({ id: 'temple-gateway', name: 'Temple gateway', cat: 'South Indian', fields: F_ALL, palettes: ['ivory-temple', 'banana-leaf', 'haldi', 'kumkum-gold', 'marigold-mehendi', 'sindoor-jewel'],
    defaults: { invocation: 'Sri Ganeshaya Namaha' }, toggles: { gopuram: 'Gopuram', bells: 'Bells', kolam: 'Kolam row', border: 'Side bands' },
    render(d, p, o, u, m) {
      const band = x => `<rect x="${x}" y="0" width="34" height="1400" fill="${p.surface}"/>` + rep(28, i => `<path d="M${x + 17} ${i * 52 + 8} l12 18 l-12 18 l-12 -18Z" fill="${i % 2 ? m : p.primary}" opacity="${i % 2 ? 1 : .8}"/>`);
      return (o.border !== false ? band(0) + band(966) : '') +
        (o.gopuram !== false ? g(500, 430, 1, 0, M.gopuram(380, 380, p, m)) + `<rect x="250" y="428" width="500" height="6" fill="${m}"/>` : '') +
        (o.bells !== false ? [180, 820].map((x, i) => g(x, 160, 1.3, 0, A('a-swing', `<path d="M0 -123 V-34" stroke="${m}" stroke-width="1.6"/>` + M.bell(1, m, p.metalHi), -i * .7))).join('') : '') +
        stack(d, p, 500, o.gopuram !== false ? 500 : 260, { w: 680, sizes: { names: 104 }, bottom: 1290 }).svg +
        (o.kolam !== false ? rep(17, i => `<circle cx="${100 + i * 50}" cy="1352" r="4" fill="${m}"/>`) + rep(16, i => `<path d="M${100 + i * 50} 1352 q25 -26 50 0 q-25 26 -50 0" fill="none" stroke="${p.primary}" stroke-width="1.6"/>`) : '');
    } });

  def({ id: 'marigold-toran', name: 'Marigold toran', cat: 'Festive', fields: F_ALL, palettes: ['marigold-mehendi', 'haldi', 'rani-emerald', 'kumkum-gold', 'ivory-temple', 'peacock'],
    defaults: { invocation: 'Shubh Vivah' }, toggles: { toran: 'Toran', diyas: 'Diyas', glow: 'Glow' },
    render(d, p, o, u, m) {
      return (o.glow !== false ? `<ellipse cx="500" cy="760" rx="520" ry="560" fill="url(#${u}-glow)"/>` : '') +
        (o.toran !== false ? A('a-sway-top', M.toran(-20, 1020, 6, p, { n: 11, c1: p.dark ? '#f2a51a' : '#f4a21b', c2: p.dark ? '#e86a17' : '#e5651a', longCentre: true })) : '') +
        stack(d, p, 500, o.toran !== false ? 330 : 200, { w: 700 }).svg +
        (o.diyas !== false ? [200, 350, 500, 650, 800].map((x, i) => g(x, 1325 - (i === 2 ? 8 : 0), i === 2 ? 1 : .8, 0, M.diya(1, p, u))).join('') : '');
    } });

  def({ id: 'jharokha', name: 'Jharokha window', cat: 'Royal', fields: F_ALL, palettes: ['midnight-gold', 'emerald-night', 'plum-champagne', 'rose-quartz', 'powder-brass', 'indigo-silver'],
    toggles: { jaali: 'Jaali lattice', dome: 'Dome', lamps: 'Lanterns' },
    render(d, p, o, u, m) {
      const arch = M.cuspedArch(130, 190, 740, 1110, 11);
      return `<defs><pattern id="${u}-jaali" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M28 2 L54 28 L28 54 L2 28Z M28 14 L42 28 L28 42 L14 28Z" fill="none" stroke="${m}" stroke-width="1.4" opacity=".45"/><circle cx="28" cy="28" r="3" fill="${m}" opacity=".5"/></pattern></defs>` +
        `<rect width="1000" height="1400" fill="${p.surface}"/>` + (o.jaali !== false ? `<rect width="1000" height="1400" fill="url(#${u}-jaali)"/>` : '') +
        (o.dome !== false ? `<path d="${M.ogeeTop(500, 70, 220, 150)}" fill="${p.shade}" stroke="${m}" stroke-width="3"/><path d="M500 70 v-40" stroke="${m}" stroke-width="3"/><circle cx="500" cy="26" r="7" fill="${m}"/>` : '') +
        `<path d="${M.cuspedArch(112, 172, 776, 1146, 11)}" fill="${m}"/><path d="${arch}" fill="${p.bg}"/><path d="${M.cuspedArch(150, 210, 700, 1070, 11)}" fill="none" stroke="${m}" stroke-width="1.2" opacity=".8"/>` +
        (o.lamps !== false ? [60, 940].map((x, i) => A('a-swing', `<path d="M${x} 0 V220" stroke="${m}" stroke-width="2"/><path d="M${x - 18} 220 h36 l-6 50 q-12 14 -24 0Z" fill="${m}"/><g class="fl"><ellipse cx="${x}" cy="248" rx="7" ry="12" fill="url(#${u}-flame)"/></g>`, -i)).join('') : '') +
        stack(d, p, 500, 500, { w: 600, sizes: { names: 104, head: 24 }, bottom: 1240 }).svg;
    } });

  def({ id: 'lotus-pond', name: 'Lotus pond', cat: 'Minimal', fields: F_ALL, palettes: ['rose-quartz', 'sage-blush', 'lavender-dusk', 'powder-brass', 'ivory-temple', 'emerald-night'],
    toggles: { lotus: 'Lotus', ripples: 'Ripples', frame: 'Hairline frame' },
    render(d, p, o, u, m) {
      return (o.frame !== false ? `<rect x="60" y="60" width="880" height="1280" fill="none" stroke="${p.line}" stroke-width="1"/>` : '') +
        stack(d, p, 500, 210, { w: 640, fonts: { names: 'pinyon', head: 'marcellus' }, sizes: { names: 110 } }).svg +
        (o.ripples !== false ? rep(4, i => `<ellipse class="a-ripple" style="animation-delay:${-i * 1.2}s" cx="500" cy="1250" rx="${150 + i * 70}" ry="${18 + i * 7}" fill="none" stroke="${p.secondary}" stroke-width="${1.6 - i * .3}" opacity="${.7 - i * .14}"/>`) : '') +
        (o.lotus !== false ? g(500, 1240, .9, 0, A('a-bob', M.lotus(1, p, m))) + g(290, 1262, .34, -10, A('a-bob', M.lotus(1, p, m), -1.3)) + g(712, 1258, .28, 12, A('a-bob', M.lotus(1, p, m), -2.1)) : '');
    } });

  def({ id: 'paisley-royal', name: 'Paisley royale', cat: 'Royal', fields: F_ALL, palettes: ['kumkum-gold', 'rani-emerald', 'ivory-temple', 'sindoor-jewel', 'peacock', 'haldi'],
    toggles: { bands: 'Paisley bands', border: 'Border', corners: 'Corner paisleys' },
    render(d, p, o, u, m) {
      const bandRow = y => `<rect x="40" y="${y - 70}" width="920" height="140" fill="${p.surface}"/>` + rep(7, i => g(130 + i * 123, y, .78, i % 2 ? 180 : 0, A('a-wobble', M.paisley(1, p, m), -i * .5)));
      return (o.border !== false ? frame(p, m, 26) : '') + (o.bands !== false ? bandRow(140) + bandRow(1260) + `<path d="M40 212 H960 M40 1188 H960" stroke="${m}" stroke-width="3"/>` : '') +
        (o.corners !== false && o.bands === false ? [[100, 100, 135], [900, 100, 225], [100, 1300, 45], [900, 1300, -45]].map(([x, y, r]) => g(x, y, .9, r, M.paisley(1, p, m))).join('') : '') +
        stack(d, p, 500, o.bands !== false ? 290 : 220, { w: 700, sizes: { names: 104 }, gap: .95 }).svg;
    } });

  def({ id: 'peacock-grace', name: 'Peacock grace', cat: 'Traditional', fields: F_ALL, palettes: ['peacock', 'midnight-gold', 'emerald-night', 'indigo-silver', 'ivory-temple', 'lavender-dusk'],
    toggles: { feathers: 'Feathers', topFeathers: 'Top feathers', frame: 'Frame' },
    render(d, p, o, u, m) {
      const fan = (x, y, s, base) => rep(5, i => g(x, y, s, base + i * 16, A('a-sway', M.feather(420 - Math.abs(i - 2) * 40, p, m), -i * .6)));
      return (o.frame !== false ? frame(p, m, 40, false) : '') +
        (o.feathers !== false ? fan(1000, 1400, 1, -95) : '') + (o.topFeathers !== false ? fan(0, 0, .7, 85) : '') +
        stack(d, p, 470, 280, { w: 640, fonts: { names: 'pinyon' } }).svg;
    } });

  def({ id: 'kolam-minimal', name: 'Kolam minimal', cat: 'South Indian', fields: F_ALL, palettes: ['ink-minimal', 'banana-leaf', 'terracotta', 'haldi', 'ivory-temple', 'powder-brass'],
    defaults: { invocation: 'Subha Muhurtham' }, toggles: { kolam: 'Kolam', dots: 'Dot row' },
    render(d, p, o, u, m) {
      return (o.kolam !== false ? g(500, 190, 1, 0, A('a-spin-slow', M.kolam(3, 52, p, p.primary))) : '') +
        stack(d, p, 500, o.kolam !== false ? 380 : 180, { w: 700, fonts: { head: 'josB', names: 'play', join: 'playI', date: 'josB', body: 'jos', venue: 'josB', intro: 'jos' }, sizes: { names: 80, join: 40, head: 22, body: 27, date: 26, venue: 28 }, headDivider: false }).svg +
        (o.dots !== false ? rep(9, i => `<circle cx="${340 + i * 40}" cy="1320" r="${i % 2 ? 3 : 5}" fill="${i % 2 ? p.accent : m}"/>`) : '');
    } });

  def({ id: 'monogram', name: 'Modern monogram', cat: 'Modern', fields: ['bride', 'join', 'groom', 'intro', 'message', 'date', 'time', 'venue', 'city', 'rsvp'], palettes: ['ink-minimal', 'sage-blush', 'powder-brass', 'rose-quartz', 'midnight-gold', 'terracotta'],
    toggles: { ring: 'Monogram ring', lines: 'Rules' },
    render(d, p, o, u, m) {
      const ini = `${(d.bride || ' ')[0]}${(d.groom || ' ')[0]}`;
      return (o.ring !== false ? `<circle class="a-breathe" cx="500" cy="300" r="170" fill="none" stroke="${m}" stroke-width="2"/><circle cx="500" cy="300" r="156" fill="none" stroke="${m}" stroke-width=".8"/>` : '') +
        T(ini[0], 432, 360, { font: 'italiana', size: 190, fill: p.primary }) + `<path d="M500 200 V400" stroke="${m}" stroke-width="1.5"/>` + T(ini[1], 570, 360, { font: 'italiana', size: 190, fill: p.primary }) +
        (o.lines !== false ? `<path d="M120 560 H880 M120 1250 H880" stroke="${p.line}" stroke-width="1"/>` : '') +
        stack({ ...d, invocation: '' }, p, 500, 610, { w: 740, names: 'inline', namesUpper: true, namesLs: .12, fonts: { names: 'italiana', join: 'italiana', intro: 'cormI', date: 'italiana', venue: 'corm' }, sizes: { names: 64, date: 36 }, midDivider: false }).svg;
    } });

  def({ id: 'botanical', name: 'Botanical corners', cat: 'Floral', fields: F_ALL, palettes: ['sage-blush', 'rose-quartz', 'lavender-dusk', 'banana-leaf', 'terracotta', 'emerald-night'],
    defaults: { invocation: 'Save our joy' }, toggles: { top: 'Top-left spray', bottom: 'Bottom-right spray', blooms: 'Blooms' },
    render(d, p, o, u, m) {
      const spray = (x, y, r, flip) => g(x, y, 1, r, A('a-sway-soft', [-30, -5, 22, 48].map((a, i) => g(0, 0, 1, a, M.sprig(330 - i * 40, p, { n: 8, c: i % 2 ? p.secondary : p.primary, c2: p.soft, buds: i % 2 === 0 }))).join('') +
        (o.blooms !== false ? g(10, -40, 1, 0, M.bloom(52, p.soft, p.tint, p.accent)) + g(80, 20, 1, 0, M.bloom(34, p.secondary, p.soft, p.accent)) + g(-50, 60, 1, 0, M.bloom(28, p.tint, p.soft, p.metal)) : ''), flip));
      return (o.top !== false ? spray(40, 60, 135, 0) : '') + (o.bottom !== false ? spray(960, 1340, -45, -2) : '') +
        stack(d, p, 500, 330, { w: 640, sizes: { names: 112 } }).svg;
    } });

  def({ id: 'art-deco', name: 'Art deco', cat: 'Modern', fields: F_ALL, palettes: ['midnight-gold', 'emerald-night', 'ink-minimal', 'plum-champagne', 'indigo-silver', 'kumkum-gold'],
    defaults: { invocation: 'The wedding of' }, toggles: { fans: 'Fans', frame: 'Stepped frame', rays: 'Rays' },
    render(d, p, o, u, m) {
      const step = `M60 200 V60 H200 M80 220 V80 H220 M100 240 V100 H240`;
      return (o.rays !== false ? rep(25, i => { const a = -90 + (i - 12) * 6; return `<line class="a-ray" style="animation-delay:${-i * .3}s" x1="500" y1="1400" x2="${f(500 + Math.cos(a * Math.PI / 180) * 1500)}" y2="${f(1400 + Math.sin(a * Math.PI / 180) * 1500)}" stroke="${m}" stroke-width="1" opacity=".18"/>`; }) : '') +
        (o.frame !== false ? [[0, 0, 1, 1], [1000, 0, -1, 1], [0, 1400, 1, -1], [1000, 1400, -1, -1]].map(([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="${step}" stroke="${m}" stroke-width="3" fill="none"/></g>`).join('') + `<rect x="60" y="60" width="880" height="1280" fill="none" stroke="${m}" stroke-width="1.2"/>` : '') +
        (o.fans !== false ? g(500, 250, 1, 0, A('a-breathe', M.fan(150, m))) + g(500, 1180, 1, 180, A('a-breathe', M.fan(110, m), -2)) : '') +
        stack(d, p, 500, o.fans !== false ? 330 : 220, { w: 660, fonts: { names: 'italiana', join: 'cinzel', head: 'cinzel', date: 'cinzel', intro: 'corm' }, names: 'stack', sizes: { names: 96, join: 36 }, colors: {} }).svg;
    } });

  def({ id: 'boho-arch', name: 'Boho arch', cat: 'Modern', fields: F_ALL, palettes: ['terracotta', 'sage-blush', 'rose-quartz', 'haldi', 'lavender-dusk', 'powder-brass'],
    defaults: { invocation: 'Together forever' }, toggles: { arch: 'Arch panel', sun: 'Sun rings', pampas: 'Pampas' },
    render(d, p, o, u, m) {
      return (o.arch !== false ? `<path d="${M.roundArch(130, 150, 740, 1150)}" fill="${p.surface}"/><path d="${M.roundArch(150, 170, 700, 1110)}" fill="none" stroke="${p.bg}" stroke-width="2"/>` : '') +
        (o.sun !== false ? rep(4, i => `<path class="a-ray" style="animation-delay:${-i * .8}s" d="M${330 - i * 34} 1300 A${170 + i * 34} ${170 + i * 34} 0 0 1 ${670 + i * 34} 1300" fill="none" stroke="${i ? p.secondary : p.primary}" stroke-width="${i ? 10 : 0}" opacity="${.55 - i * .1}"/>`) + `<path d="M330 1300 A170 170 0 0 1 670 1300Z" fill="${p.primary}" opacity=".22"/>` : '') +
        (o.pampas !== false ? g(110, 1400, 1, -14, A('a-sway', M.pampas(520, p.secondary))) + g(60, 1400, 1, -28, A('a-sway', M.pampas(400, p.metal), -1.5)) + g(890, 1400, 1, 14, A('a-sway', M.pampas(500, p.secondary), -.7)) + g(940, 1400, 1, 26, A('a-sway', M.pampas(380, p.metal), -2.2)) : '') +
        stack(d, p, 500, 300, { w: 600, fonts: { names: 'pinyon', head: 'josB', date: 'josB', body: 'corm' }, sizes: { names: 104, head: 22, date: 26 } }).svg;
    } });

  def({ id: 'banana-lamp', name: 'Banana leaf and lamp', cat: 'South Indian', fields: F_ALL, palettes: ['banana-leaf', 'ivory-temple', 'haldi', 'kumkum-gold', 'marigold-mehendi', 'emerald-night'],
    defaults: { invocation: 'சுப முகூர்த்தம்' }, toggles: { leaves: 'Banana leaves', lamp: 'Kuthuvilakku', garland: 'Jasmine string' },
    render(d, p, o, u, m) {
      const leafC = p.dark ? '#3f8a49' : '#4f8f3a', mid = '#cfe6a7';
      return (o.leaves !== false ? g(-70, 1460, 1, 9, A('a-sway', M.bananaLeaf(980, leafC, mid))) + g(1070, 1460, 1, -9, A('a-sway', M.bananaLeaf(980, leafC, mid), -1.8)) + g(-30, 1460, 1, 22, A('a-sway', M.bananaLeaf(560, p.dark ? '#2f6b39' : '#3d7a2e', mid), -.9)) + g(1030, 1460, 1, -22, A('a-sway', M.bananaLeaf(560, p.dark ? '#2f6b39' : '#3d7a2e', mid), -2.6)) : '') +
        (o.garland !== false ? A('a-sway-top', `<path d="M120 40 Q500 150 880 40" fill="none" stroke="${p.line}" stroke-width="1.5"/>` + rep(23, i => { const t = (i + .5) / 23, x = 120 + 760 * t, y = 40 + 2 * (1 - t) * t * 110 * 2 * .5 + Math.sin(t * Math.PI) * 0; return `<ellipse cx="${f(x)}" cy="${f(40 + Math.sin(t * Math.PI) * 55)}" rx="7" ry="11" fill="#fffdf4" stroke="${p.line}" stroke-width=".8"/>`; })) : '') +
        stack(d, p, 500, 210, { w: 560, bottom: o.lamp !== false ? 1110 : 1300, sizes: { names: 104, head: 30 }, fonts: { head: d.invocation && /[஀-௿]/.test(d.invocation) ? 'tamil' : 'cinzel' } }).svg +
        (o.lamp !== false ? g(500, 1385, .6, 0, M.lamp(1, p, u)) : '');
    } });

  def({ id: 'elephant-procession', name: 'Elephant procession', cat: 'Festive', fields: F_ALL, palettes: ['haldi', 'rani-emerald', 'marigold-mehendi', 'peacock', 'sindoor-jewel', 'powder-brass'],
    toggles: { elephants: 'Elephants', band: 'Top band', garland: 'Garland' },
    render(d, p, o, u, m) {
      const body = p.dark ? p.soft : p.primary;
      return (o.band !== false ? `<rect width="1000" height="70" fill="${p.primary}"/>` + rep(20, i => `<path d="M${i * 50} 70 l25 26 l25 -26Z" fill="${p.primary}"/><circle cx="${i * 50 + 25}" cy="84" r="4" fill="${m}"/>`) + rep(40, i => `<circle cx="${i * 25 + 12}" cy="35" r="5" fill="${m}"/>`) : '') +
        (o.elephants !== false ? `<path d="M0 1360 H1000" stroke="${m}" stroke-width="3"/>` + g(250, 1358, 1.25, 0, A('a-bob', M.elephant(p, body, p.accent))) + g(750, 1358, 1.25, 0, `<g transform="scale(-1 1)">${A('a-bob', M.elephant(p, body, p.accent), -1.1)}</g>`) : '') +
        (o.garland !== false && o.elephants !== false ? `<path d="M410 1190 Q500 1250 590 1190" fill="none" stroke="${m}" stroke-width="3"/>` + rep(7, i => { const t = (i + .5) / 7; return g(410 + 180 * t, 1190 + Math.sin(t * Math.PI) * 30, 1, 0, M.marigold(9, '#f4a21b', '#c25a0c')); }) : '') +
        stack(d, p, 500, 190, { w: 700, sizes: { names: 100 }, gap: .95 }).svg;
    } });

  def({ id: 'celestial', name: 'Celestial night', cat: 'Celestial', fields: F_ALL, palettes: ['midnight-gold', 'indigo-silver', 'plum-champagne', 'emerald-night', 'peacock', 'kumkum-gold'],
    defaults: { invocation: 'Written in the stars' }, toggles: { moon: 'Moon', stars: 'Stars', constellation: 'Constellation' },
    render(d, p, o, u, m) {
      const r = rand(42);
      return (o.stars !== false ? rep(90, () => { const x = r() * 1000, y = r() * 1400, s = r(); if (x > 180 && x < 820 && y > 300 && y < 1250) return ''; return `<circle class="tw" style="animation-delay:-${f(s * 5)}s" cx="${f(x)}" cy="${f(y)}" r="${f(.8 + s * 2)}" fill="${p.ink}" opacity="${f(.25 + s * .5)}"/>`; }) + rep(14, i => { const side = i % 2, x = side ? 830 + r() * 130 : 40 + r() * 130, y = 60 + r() * 1280; return g(x, y, 1, 0, M.star4(8 + r() * 12, m)); }) : '') +
        (o.moon !== false ? g(500, 190, 1, -20, A('a-bob', M.crescent(80, m))) + `<circle cx="500" cy="190" r="118" fill="none" stroke="${m}" stroke-width="1" opacity=".5"/>` : '') +
        (o.constellation !== false ? (() => { const pts = [[120, 1180], [210, 1120], [300, 1170], [380, 1090], [470, 1140]]; return `<path d="M${pts.map(q => q.join(' ')).join(' L')}" stroke="${m}" stroke-width="1" fill="none" opacity=".7"/>` + pts.map(q => g(q[0], q[1], 1, 0, M.star4(9, m))).join('') + `<g transform="translate(1000 0) scale(-1 1)"><path d="M${pts.map(q => q.join(' ')).join(' L')}" stroke="${m}" stroke-width="1" fill="none" opacity=".7"/>${pts.map(q => g(q[0], q[1] + 40, 1, 0, M.star4(7, m))).join('')}</g>`; })() : '') +
        stack(d, p, 500, o.moon !== false ? 380 : 220, { w: 680, bottom: 1240, fonts: { names: 'pinyon', head: 'marcellus', date: 'marcellus' } }).svg;
    } });

  def({ id: 'kalash-blessing', name: 'Kalash blessing', cat: 'Traditional', fields: F_ALL, palettes: ['sindoor-jewel', 'ivory-temple', 'kumkum-gold', 'haldi', 'marigold-mehendi', 'rani-emerald'],
    defaults: { invocation: 'शुभ विवाह' }, toggles: { kalash: 'Kalash', corners: 'Corner filigree', border: 'Border' },
    render(d, p, o, u, m) {
      return (o.border !== false ? frame(p, m, 30) : '') +
        (o.corners !== false ? [[44, 44, 1, 1], [956, 44, -1, 1], [44, 1356, 1, -1], [956, 1356, -1, -1]].map(([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx * 1.1} ${sy * 1.1})">${M.corner(1, m)}</g>`).join('') : '') +
        (o.kalash !== false ? g(500, 330, 1, 0, A('a-bob', M.kalash(1, p, m))) : '') +
        stack(d, p, 500, o.kalash !== false ? 430 : 220, { w: 680, sizes: { names: 104, head: 34 }, fonts: { head: d.invocation && /[ऀ-ॿ]/.test(d.invocation) ? 'deva' : 'cinzel' } }).svg;
    } });

  def({ id: 'rangoli-bloom', name: 'Rangoli bloom', cat: 'Festive', fields: F_ALL, palettes: ['rani-emerald', 'haldi', 'marigold-mehendi', 'peacock', 'lavender-dusk', 'sindoor-jewel'],
    toggles: { corners: 'Corner rangoli', crown: 'Centre rangoli' },
    render(d, p, o, u, m) {
      return (o.corners !== false ? g(0, 0, 1, 0, A('a-spin', M.rangoli(260, p, m))) + g(1000, 1400, 1, 0, A('a-spin-rev', M.rangoli(260, p, m))) + g(1000, 0, .5, 0, A('a-spin-rev', M.rangoli(200, p, m))) + g(0, 1400, .5, 0, A('a-spin', M.rangoli(200, p, m))) : '') +
        (o.crown !== false ? g(500, 230, 1, 0, A('a-spin-slow', M.rangoli(80, p, m))) : '') +
        stack(d, p, 500, o.crown !== false ? 380 : 260, { w: 640, sizes: { names: 104 } }).svg;
    } });

  def({ id: 'save-the-date', name: 'Photo save the date', cat: 'Modern', fields: ['bride', 'join', 'groom', 'date', 'venue', 'city', 'message'], palettes: ['rose-quartz', 'sage-blush', 'ink-minimal', 'powder-brass', 'terracotta', 'midnight-gold'],
    defaults: { message: 'Formal invitation to follow' }, toggles: { photo: 'Photo circle', sprigs: 'Sprigs' }, photo: true,
    render(d, p, o, u, m) {
      const ph = d.photo ? `<image href="${esc(d.photo)}" x="290" y="120" width="420" height="420" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u}-ph)"/>` :
        `<circle cx="500" cy="330" r="210" fill="${p.surface}"/><path d="M380 500 Q400 360 460 330 Q430 300 430 270 Q430 220 470 215 Q505 215 505 265 Q505 300 480 330 Q520 340 530 380 Q545 330 580 320 Q560 290 565 262 Q572 225 600 230 Q630 238 625 280 Q620 310 600 325 Q650 350 640 500Z" fill="${p.soft}"/>`;
      return (o.photo !== false ? `<defs><clipPath id="${u}-ph"><circle cx="500" cy="330" r="210"/></clipPath></defs>${ph}<circle cx="500" cy="330" r="224" fill="none" stroke="${m}" stroke-width="2"/>` : '') +
        (o.sprigs !== false && o.photo !== false ? g(300, 470, .9, -130, A('a-sway-soft', M.sprig(200, p, { n: 6 }))) + g(700, 470, .9, 130, A('a-sway-soft', M.sprig(200, p, { n: 6 }), -1.5)) : '') +
        T('Save the Date', 500, o.photo !== false ? 690 : 380, { font: 'vibes', size: 130, fill: p.primary, max: 820 }) +
        T(`${d.bride} ${d.join} ${d.groom}`, 500, o.photo !== false ? 790 : 500, { font: 'cinzel', size: 40, ls: .16, upper: true, fill: p.ink, max: 800 }) +
        g(500, o.photo !== false ? 850 : 560, 1, 0, M.divider(260, m, p.accent)) +
        T(d.date, 500, o.photo !== false ? 950 : 680, { font: 'italiana', size: 64, fill: p.primary, max: 800 }) +
        T(d.venue, 500, o.photo !== false ? 1040 : 770, { font: 'cormB', size: 36, fill: p.ink, max: 760 }) +
        T(d.city, 500, o.photo !== false ? 1088 : 818, { font: 'corm', size: 30, fill: p.ink, max: 760 }) +
        T(d.message, 500, 1300, { font: 'cormI', size: 30, fill: p.ink, max: 760, op: .9 });
    } });

  def({ id: 'type-poster', name: 'Editorial type', cat: 'Modern', fields: ['intro', 'bride', 'join', 'groom', 'date', 'time', 'venue', 'city', 'rsvp'], palettes: ['ink-minimal', 'sindoor-jewel', 'haldi', 'peacock', 'rani-emerald', 'terracotta'],
    toggles: { rules: 'Rules', block: 'Colour block' },
    render(d, p, o, u, m) {
      const x = 90, maxW = 820;
      return (o.block !== false ? `<rect x="0" y="0" width="1000" height="140" fill="${p.surface}"/><rect x="0" y="1180" width="1000" height="220" fill="${p.surface}"/>` : '') +
        T(d.intro, x, 100, { font: 'josB', size: 24, ls: .2, upper: true, fill: p.ink, anchor: 'start', max: maxW }) +
        T(d.bride, x - 6, 420, { font: 'play', size: 230, fill: p.primary, anchor: 'start', max: maxW }) +
        T(d.join, x + 4, 560, { font: 'playI', size: 120, fill: p.dark ? p.secondary : p.secondary, anchor: 'start' }) +
        T(d.groom, x - 6, 790, { font: 'play', size: 230, fill: p.primary, anchor: 'start', max: maxW }) +
        (o.rules !== false ? `<path d="M${x} 880 H910" stroke="${p.ink}" stroke-width="2"/><path d="M${x} 1100 H910" stroke="${p.ink}" stroke-width="1"/><path d="M370 900 V1080 M640 900 V1080" stroke="${p.line}" stroke-width="1"/>` : '') +
        [['When', d.date, d.time], ['Where', d.venue, d.city], ['Reply', d.rsvp, '']].map(([h, a, b], i) => { const cx = x + i * 275; return T(h, cx, 940, { font: 'josB', size: 20, ls: .18, upper: true, fill: p.primary, anchor: 'start' }) + P(a, cx, 990, { font: 'corm', size: 30, max: 240, fill: p.ink, anchor: 'start', lines: 2, lh: 1.15 }).svg + T(b, cx, 1068, { font: 'cormI', size: 26, max: 240, fill: p.ink, anchor: 'start' }); }).join('') +
        g(500, 1290, 1, 0, M.divider(200, m, p.accent));
    } });

  def({ id: 'floral-wreath', name: 'Floral wreath', cat: 'Floral', fields: F_ALL, palettes: ['sage-blush', 'rose-quartz', 'lavender-dusk', 'banana-leaf', 'plum-champagne', 'emerald-night'],
    toggles: { wreath: 'Wreath', frame: 'Frame' },
    render(d, p, o, u, m) {
      const ini = `${(d.bride || ' ')[0]} ${d.join || '&'} ${(d.groom || ' ')[0]}`;
      return (o.frame !== false ? frame(p, p.line, 50, false) : '') +
        (o.wreath !== false ? g(500, 330, 1, 0, A('a-spin-slow', M.wreath(190, p))) : '') + T(ini, 500, 362, { font: 'pinyon', size: 104, fill: p.primary, max: 300 }) +
        stack({ ...d }, p, 500, 610, { w: 700, sizes: { names: 96 }, names: 'inline', headDivider: true }).svg;
    } });

  // ---------- build ----------
  const SAMPLE = { invocation: 'Shubh Vivah', intro: 'Together with their families', bride: 'Ananya', join: '&', groom: 'Karthik', message: 'request the pleasure of your company as they begin their journey together', date: 'Sunday, 14 February 2027', time: 'Muhurtham 9:30 AM', venue: 'Sri Meenakshi Kalyana Mandapam', city: 'Madurai, Tamil Nadu', rsvp: 'Kindly reply by 31 January' };
  const byId = Object.fromEntries(S.map(s => [s.id, s]));
  let uidN = 0;
  // returns the card SVG; fontCss = @font-face rules to embed (exporters pass them)
  function render(stencilId, data = {}, palette, opts = {}, fontCss = '') {
    const s = byId[stencilId]; const raw = palette.palette || palette; const p = C.derive(raw);
    const d = { ...SAMPLE, ...(s.defaults || {}), ...data };
    const u = opts.uid || ('c' + (++uidN).toString(36));
    const m = opts.foil === false ? p.metal : `url(#${u}-foil)`;
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1400" width="${opts.width || 1000}" height="${opts.height || 1400}">${fontCss ? `<style>${fontCss}</style>` : ''}${M.defs(u, p)}<g clip-path="url(#${u}-card)"><rect width="1000" height="1400" fill="${p.bg}"/>${s.render(d, p, opts, u, m)}${M.grain(u, opts)}</g></svg>`;
  }
  // which fonts a rendered card uses (for embedding only what is needed)
  const fontsUsed = svg => Object.values(FONTS).filter(([fam, wt, st]) => svg.includes(`'${fam}'`) && svg.includes(`font-weight="${wt}" font-style="${st}"`) || (fam.startsWith('Tiro') && new RegExp(fam === 'Tiro Tamil' ? '[஀-௿]' : '[ऀ-ॿ]').test(svg)));
  const swatchesFor = id => byId[id].palettes.map(pid => C.CURATED.find(c => c.id === pid));

  const api = { STENCILS: S, byId, FONTS, SAMPLE, render, fontsUsed, swatchesFor, measure, esc };
  if (isNode) module.exports = api; else root.CardStencils = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* Animated invitation player: envelope opening, zoom-in reveal, parallax depth layers, moving motifs,
   falling petals or sparkles, tap-to-zoom and music (built-in synthesized tune or a 30-second loop of the
   couple's own song). Needs only pre-rendered SVG strings, so the same file runs inside the studio and
   inside the stand-alone invitation HTML that the studio saves. Browser only. */
(function (root) {
  const CSS = `
.lv{position:relative;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 80% at 50% 30%,var(--lv-g1),var(--lv-g2));font-family:'Cormorant Garamond',Georgia,serif;user-select:none;-webkit-tap-highlight-color:transparent}
.lv *{box-sizing:border-box}
.lv-scene{position:relative;height:min(92%,calc(var(--lv-w) * 1.4));aspect-ratio:5/7;perspective:1400px;transform:translateY(-20%);transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
.lv.out .lv-scene{transform:none}
.lv-card{position:absolute;inset:0;transform-style:preserve-3d;transform:translateY(52%) scale(.86);clip-path:inset(0 0 50% 0);transition:transform 1.1s cubic-bezier(.2,.8,.2,1),clip-path 1.1s;z-index:2;will-change:transform}
.lv-tilt{position:absolute;inset:0;border-radius:6px;overflow:hidden;box-shadow:0 40px 70px -30px #000b,0 0 0 1px #ffffff12;transform-style:preserve-3d}
.lv-zoom{position:absolute;inset:0;transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.lv-l{position:absolute;inset:0}
.lv-l svg{display:block;width:100%;height:100%}
.lv-back{transform:scale(1.04)}
.lv-parts{pointer-events:none;overflow:hidden}
.lv-sheen{position:absolute;inset:-20%;pointer-events:none;background:radial-gradient(40% 30% at var(--sx,30%) var(--sy,20%),#ffffff38,transparent 70%);mix-blend-mode:soft-light;opacity:0;transition:opacity 1s}
.lv-env,.lv-eb,.lv-fb{position:absolute;left:-4%;right:-4%;bottom:-2%;height:60%;transition:transform 1s cubic-bezier(.5,0,.3,1),opacity .8s}
.lv-env{z-index:3}.lv-eb{z-index:1;background:var(--lv-env2);border-radius:8px}.lv-fb{z-index:4;perspective:900px;pointer-events:none;transition:transform 1s cubic-bezier(.5,0,.3,1),opacity .8s,z-index 0s .4s}
.lv-pocket,.lv-flap{position:absolute;left:0;right:0}
.lv-pocket{inset:0;z-index:3;background:linear-gradient(160deg,var(--lv-env),var(--lv-env2));clip-path:polygon(0 0,50% 52%,100% 0,100% 100%,0 100%);border-radius:8px;box-shadow:inset 0 -30px 60px -40px #0006}
.lv-pocket:after{content:"";position:absolute;inset:0;background:linear-gradient(20deg,transparent 48%,#0000001a 50%,transparent 52%),linear-gradient(-20deg,transparent 48%,#0000001a 50%,transparent 52%)}
.lv-flap{top:0;height:62%;background:linear-gradient(180deg,var(--lv-env2),var(--lv-env));clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0;transition:transform .8s cubic-bezier(.4,0,.2,1);filter:drop-shadow(0 6px 6px #0004)}
.lv-seal{position:absolute;left:50%;top:62%;width:clamp(64px,22%,110px);aspect-ratio:1;transform:translate(-50%,-50%);z-index:5;border:0;border-radius:50%;cursor:pointer;background:radial-gradient(circle at 35% 30%,var(--lv-sealhi),var(--lv-seal) 60%);box-shadow:0 6px 14px #0006,inset 0 0 0 5px #ffffff22,inset 0 -6px 10px #0004;color:var(--lv-sealink);font:400 clamp(22px,6vw,34px) 'Great Vibes','Pinyon Script',cursive;transition:transform .5s,opacity .5s;animation:lv-pulse 2.2s ease-in-out infinite}
.lv-hint{position:absolute;bottom:4%;left:0;right:0;text-align:center;margin:0;color:var(--lv-hint);font:500 clamp(15px,2.6vw,19px)/1.3 'Cormorant Garamond',serif;letter-spacing:.06em;transition:opacity .6s;z-index:6}
.lv-ctrl{position:absolute;top:12px;right:12px;display:flex;gap:8px;z-index:8;opacity:0;transition:opacity .6s}
.lv-ctrl button,.lv-ctrl a{min-width:44px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #ffffff40;background:#00000040;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px);display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
.lv.open .lv-flap{transform:rotateX(178deg)}.lv.open .lv-fb{z-index:1}
.lv.open .lv-seal{transform:translate(-50%,-50%) scale(.4);opacity:0;pointer-events:none}
.lv.open .lv-hint{opacity:0}
.lv.out .lv-card{transform:translateY(-12%) scale(.9);clip-path:inset(0 0 0 0)}
.lv.out .lv-env,.lv.out .lv-eb,.lv.out .lv-fb{transform:translateY(115%);opacity:0}
.lv.shown .lv-card{transform:none}
.lv.shown .lv-card{clip-path:none}.lv.shown .lv-env,.lv.shown .lv-eb,.lv.shown .lv-fb{display:none}
.lv.shown .lv-sheen{opacity:1}
.lv.shown .lv-ctrl{opacity:1}
.lv.shown .lv-tilt{cursor:zoom-in}
.lv.zoomed .lv-tilt{cursor:zoom-out}
.lv-p{position:absolute;top:-8%;left:var(--x);width:var(--s);height:var(--s);animation:lv-fall var(--d) linear var(--dl) infinite;opacity:0}
.lv-p i{display:block;width:100%;height:100%;animation:lv-sway calc(var(--d) / 3) ease-in-out var(--dl) infinite alternate}
.lv-p svg{display:block;width:100%;height:100%}
@keyframes lv-fall{0%{transform:translateY(0) rotate(0);opacity:0}8%{opacity:var(--o)}90%{opacity:var(--o)}100%{transform:translateY(118vh) rotate(var(--r));opacity:0}}
@keyframes lv-sway{from{transform:translateX(calc(var(--w) * -1))}to{transform:translateX(var(--w))}}
@keyframes lv-pulse{50%{box-shadow:0 6px 14px #0006,inset 0 0 0 5px #ffffff22,0 0 0 10px #ffffff18}}
/* moving motifs (classes are set by the stencils) */
.lv-on .a-spin,.lv-on .a-spin-slow,.lv-on .a-spin-rev,.lv-on .a-swing,.lv-on .a-sway,.lv-on .a-sway-top,.lv-on .a-sway-soft,.lv-on .a-bob,.lv-on .a-wobble,.lv-on .a-breathe,.lv-on .fl,.lv-on .a-ripple{transform-box:fill-box}
.lv-on .a-spin{transform-origin:50% 50%;animation:lv-rot 90s linear infinite}
.lv-on .a-spin-rev{transform-origin:50% 50%;animation:lv-rot 110s linear infinite reverse}
.lv-on .a-spin-slow{transform-origin:50% 50%;animation:lv-rot 140s linear infinite}
.lv-on .a-swing{transform-origin:50% 0;animation:lv-swing 2.8s ease-in-out infinite alternate}
.lv-on .a-sway{transform-origin:50% 100%;animation:lv-sway2 4.5s ease-in-out infinite alternate}
.lv-on .a-sway-soft{transform-origin:50% 50%;animation:lv-sway3 6s ease-in-out infinite alternate}
.lv-on .a-sway-top{transform-origin:50% 0;animation:lv-sway3 5s ease-in-out infinite alternate}
.lv-on .a-bob{transform-origin:50% 100%;animation:lv-bob 3.4s ease-in-out infinite alternate}
.lv-on .a-wobble{transform-origin:50% 60%;animation:lv-swing 3.6s ease-in-out infinite alternate}
.lv-on .a-breathe{transform-origin:50% 50%;animation:lv-breathe 4s ease-in-out infinite alternate}
.lv-on .a-ripple{transform-origin:50% 50%;animation:lv-ripple 4.8s ease-out infinite}
.lv-on .a-ray{animation:lv-ray 3.2s ease-in-out infinite alternate}
.lv-on .fl{transform-origin:50% 100%;animation:lv-flick .9s ease-in-out infinite alternate}
.lv-on .tw{animation:lv-tw 3.6s ease-in-out infinite alternate}
@keyframes lv-rot{to{transform:rotate(360deg)}}
@keyframes lv-swing{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes lv-sway2{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
@keyframes lv-sway3{from{transform:rotate(-1.4deg)}to{transform:rotate(1.4deg)}}
@keyframes lv-bob{from{transform:translateY(0)}to{transform:translateY(-3.5%)}}
@keyframes lv-breathe{from{transform:scale(.97);opacity:.75}to{transform:scale(1.03);opacity:1}}
@keyframes lv-ripple{0%{transform:scale(.7);opacity:0}30%{opacity:.8}100%{transform:scale(1.25);opacity:0}}
@keyframes lv-ray{from{opacity:.08}to{opacity:.35}}
@keyframes lv-flick{0%{transform:scale(.92,.86)}50%{transform:scale(1.04,1.08)}100%{transform:scale(.97,1.14) skewX(2deg)}}
@keyframes lv-tw{from{opacity:.15}to{opacity:1}}
.lv-pages{position:absolute;inset:0;overflow:hidden;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none}
.lv-pages::-webkit-scrollbar{display:none}
.lv.shown .lv-pages{overflow-y:auto}
.lv-page{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;scroll-snap-align:start;overflow:hidden}
.lv-gal,.lv-vid{background:var(--lv-paper);color:var(--lv-ink);gap:2.4%;padding:6% 5%}
.lv-bd{position:absolute;inset:0;opacity:.22;pointer-events:none}
.lv-bd svg{display:block;width:100%;height:100%}
.lv-h{position:relative;margin:0;font:400 clamp(30px,7.5vmin,60px)/1.1 'Great Vibes','Pinyon Script',cursive;color:var(--lv-primary);text-align:center}
.lv-dv{position:relative;width:min(220px,50%);height:12px;background:linear-gradient(var(--lv-metal),var(--lv-metal)) center/100% 1.5px no-repeat}
.lv-dv:after{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;background:var(--lv-accent);transform:translate(-50%,-50%) rotate(45deg)}
.lv-fr{position:relative;padding:6px;background:linear-gradient(135deg,var(--lv-mhi),var(--lv-metal) 40%,var(--lv-mlo) 70%,var(--lv-metal));box-shadow:0 24px 40px -24px #0009;flex:none}
.lv-in{position:relative;overflow:hidden;width:100%;height:100%;background:var(--lv-surface)}
.lv-gf{height:64%;aspect-ratio:4/5;max-width:88%}
.lv-gf.f-circle{aspect-ratio:1;height:auto;width:min(80%,58vh)}
.f-arch,.f-arch>.lv-in{border-radius:50% 50% 10px 10px/38% 38% 10px 10px}
.f-circle,.f-circle>.lv-in{border-radius:50%}
.f-ornate{border-radius:4px;box-shadow:0 0 0 6px var(--lv-paper),0 0 0 8px var(--lv-metal),0 24px 40px -24px #0009}
.f-ornate>.lv-in{border-radius:2px}
.f-rect{padding:3px;border-radius:2px}
.f-deco,.f-deco>.lv-in{clip-path:polygon(7% 0,93% 0,100% 5%,100% 95%,93% 100%,7% 100%,0 95%,0 5%)}
.f-round,.f-round>.lv-in{border-radius:18px}
.lv-sl{position:absolute;inset:0;opacity:0;transition:opacity 1.3s ease}
.lv-sl img{display:block;width:100%;height:100%;object-fit:cover}
.lv-sl.on{opacity:1}
.lv-sl.on img{animation:lv-kb 9s ease-out forwards}
.lv-sl:nth-child(2n).on img{animation-name:lv-kb2}
@keyframes lv-kb{from{transform:scale(1.02)}to{transform:scale(1.14) translate(-2%,-1%)}}
@keyframes lv-kb2{from{transform:scale(1.14) translate(2%,1%)}to{transform:scale(1.02)}}
.lv-tag{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);font:600 12px system-ui,sans-serif;color:#fff;background:#0007;border-radius:999px;padding:3px 10px;white-space:nowrap}
.lv-ar{position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:50%;border:0;background:#0006;color:#fff;font:600 22px/1 system-ui,sans-serif;cursor:pointer;z-index:2}
.lv-ar.l{left:8px}.lv-ar.r{right:8px}
.f-circle .lv-ar.l{left:12%}.f-circle .lv-ar.r{right:12%}
.lv-dots{position:relative;display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:80%}
.lv-dots button{width:10px;height:10px;padding:0;border-radius:50%;border:1px solid var(--lv-primary);background:none;cursor:pointer}
.lv-dots button[aria-current=true]{background:var(--lv-primary)}
.lv-vf video{display:block;width:100%;height:100%;object-fit:cover;background:#000}
.lv-play{position:absolute;left:50%;top:50%;width:76px;height:76px;transform:translate(-50%,-50%);border-radius:50%;border:0;cursor:pointer;background:var(--lv-primary);box-shadow:0 0 0 8px #ffffff40,0 10px 30px #0008;z-index:2}
.lv-play:before{content:"";position:absolute;left:54%;top:50%;transform:translate(-50%,-50%);border-style:solid;border-width:14px 0 14px 23px;border-color:transparent transparent transparent var(--lv-paper)}
.lv-vf.playing .lv-play{opacity:0;pointer-events:none}
.lv-more{position:absolute;bottom:2.5%;left:50%;transform:translate(-50%,20px);z-index:6;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #ffffff55;background:#00000055;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .6s .4s,transform .6s .4s;backdrop-filter:blur(6px)}
.lv.shown .lv-more{opacity:1;transform:translate(-50%,0);pointer-events:auto;animation:lv-nudge 2.4s ease-in-out 2s infinite}
@keyframes lv-nudge{50%{transform:translate(-50%,6px)}}
.lv-cap{position:relative;margin:0;font:500 clamp(15px,2.4vmin,19px)/1.4 'Cormorant Garamond',serif;color:var(--lv-ink);opacity:.85;text-align:center;max-width:36ch}
@media (prefers-reduced-motion:reduce){.lv *,.lv-on *{animation:none!important;transition:none!important}}
`;

  const SHAPES = {
    petal: c => `<svg viewBox="-10 -16 20 32"><path d="M0 -15 C9 -8 9 8 0 15 C-9 8 -9 -8 0 -15Z" fill="${c}"/><path d="M0 -12 V12" stroke="#ffffff55" stroke-width="1"/></svg>`,
    marigold: c => `<svg viewBox="-10 -10 20 20"><path d="M-8 -3 Q0 -12 8 -3 Q6 8 0 9 Q-6 8 -8 -3Z" fill="${c}"/></svg>`,
    jasmine: c => `<svg viewBox="-12 -12 24 24">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3.6" ry="8" cy="-6" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="2.4" fill="#f3d36b"/></svg>`,
    star: c => `<svg viewBox="-10 -10 20 20"><path d="M0 -10 Q1.2 -1.2 10 0 Q1.2 1.2 0 10 Q-1.2 1.2 -10 0 Q-1.2 -1.2 0 -10Z" fill="${c}"/></svg>`,
    dust: c => `<svg viewBox="-10 -10 20 20"><circle r="9" fill="${c}" opacity=".25"/><circle r="3.5" fill="${c}"/></svg>`
  };
  const KINDS = { Traditional: ['dust', 'petal'], Royal: ['dust', 'petal'], Festive: ['marigold', 'petal'], 'South Indian': ['jasmine', 'marigold'], Floral: ['petal'], Minimal: ['petal', 'dust'], Modern: ['dust', 'petal'], Celestial: ['star', 'dust'] };

  // ---------- music ----------
  function Music(cfg) {
    let el = null, ctx = null, timer = null, playing = false, master = null;
    if (cfg && cfg.src) {
      el = new Audio(cfg.src); el.preload = 'auto';
      const st = +cfg.start || 0, len = cfg.length || 30;
      el.addEventListener('timeupdate', () => { if (el.currentTime >= st + len || el.currentTime < st - .5) el.currentTime = st; });
      return {
        play() { el.currentTime = st; el.volume = 0; const p = el.play(); playing = true; let v = 0; const f = setInterval(() => { v = Math.min(1, v + .08); el.volume = v; if (v >= 1) clearInterval(f); }, 120); return p; },
        pause() { el.pause(); playing = false; }, get playing() { return playing; }, stop() { el.pause(); playing = false; }
      };
    }
    // Built-in tune, made on the fly: tanpura-style drone on D with a plucked melody in raag Mohanam (D E F# A B)
    const SA = 146.83, scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
    const phrase = [[5, 1], [6, 1], [7, 2], [6, 1], [5, 1], [4, 2], [3, 1], [4, 1], [5, 2], [-1, 2], [5, 1], [7, 1], [8, 2], [7, 1], [6, 1], [5, 3], [-1, 1],
      [4, 1], [5, 1], [6, 1], [7, 1], [6, 2], [5, 1], [4, 1], [3, 2], [2, 1], [3, 1], [4, 3], [-1, 1], [3, 1], [2, 1], [0, 2], [1, 1], [2, 1], [3, 4], [-1, 2]];
    const beat = 60 / 76;
    function start() {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume && ctx.resume();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      master.gain.linearRampToValueAtTime(.55, ctx.currentTime + 2.5);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(master);
      [SA / 2, SA * 1.5 / 2, SA, SA * 2].forEach((fq, i) => {
        const o = ctx.createOscillator(), gn = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = fq; o.detune.value = (i - 1.5) * 3; gn.gain.value = .035;
        lfo.frequency.value = .11 + i * .05; lg.gain.value = .02; lfo.connect(lg); lg.connect(gn.gain);
        o.connect(gn); gn.connect(lp); o.start(); lfo.start();
      });
      let t = ctx.currentTime + .6, i = 0;
      const pluck = (fq, when, dur) => {
        [1, 2, 3].forEach((h, k) => {
          const o = ctx.createOscillator(), gn = ctx.createGain();
          o.type = k ? 'sine' : 'triangle'; o.frequency.value = fq * h;
          gn.gain.setValueAtTime(0, when); gn.gain.linearRampToValueAtTime([.22, .07, .03][k], when + .012);
          gn.gain.exponentialRampToValueAtTime(.0008, when + dur * 1.6 + .6);
          o.connect(gn); gn.connect(master); o.start(when); o.stop(when + dur * 1.6 + .7);
        });
      };
      timer = setInterval(() => {
        while (t < ctx.currentTime + .4) {
          const [deg, len] = phrase[i % phrase.length];
          if (deg >= 0) pluck(SA * 2 ** (scale[deg] / 12), t, len * beat);
          t += len * beat; i++;
        }
      }, 100);
    }
    return {
      play() { if (!playing) { start(); playing = true; } return Promise.resolve(); },
      pause() { if (!playing) return; playing = false; clearInterval(timer); const m = master; m.gain.cancelScheduledValues(ctx.currentTime); m.gain.setValueAtTime(m.gain.value, ctx.currentTime); m.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); setTimeout(() => m.disconnect(), 800); },
      stop() { this.pause(); }, get playing() { return playing; }
    };
  }

  // split one rendered card into a back layer (everything but text) and a front layer (text only)
  function split(backSvg, frontSvg) {
    const P = new DOMParser(), X = new XMLSerializer();
    const b = P.parseFromString(backSvg, 'image/svg+xml').documentElement;
    b.querySelectorAll('text,.lf').forEach(t => t.remove());
    const f = P.parseFromString(frontSvg, 'image/svg+xml').documentElement, grp = f.querySelector('g[clip-path]');
    const texts = [...f.querySelectorAll('text,.lf')].filter(t => !t.parentElement.closest('.lf')); grp.innerHTML = ''; texts.forEach(t => grp.appendChild(t));
    return { back: X.serializeToString(b), front: X.serializeToString(f) };
  }

  function mount(el, cfg) {
    const pal = cfg.pal, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrap = document.createElement('div'); wrap.className = 'lv';
    const v = { '--lv-g1': pal.dark ? pal.surface : mixHex(pal.primary, '#000000', .55), '--lv-g2': pal.dark ? '#08060a' : mixHex(pal.primary, '#000000', .82), '--lv-env': pal.dark ? pal.surface : pal.bg, '--lv-env2': pal.dark ? pal.bg : pal.surface, '--lv-seal': pal.primary, '--lv-sealhi': mixHex(pal.primary, '#ffffff', .35), '--lv-sealink': pal.dark ? pal.bg : '#fff8ee', '--lv-hint': '#f6ece4', '--lv-paper': pal.bg, '--lv-ink': pal.ink, '--lv-primary': pal.primary, '--lv-accent': pal.accent, '--lv-metal': pal.metal, '--lv-mhi': pal.metalHi || pal.metal, '--lv-mlo': pal.metalLo || pal.metal, '--lv-surface': pal.surface };
    for (const k in v) wrap.style.setProperty(k, v[k]);
    const kinds = KINDS[cfg.category] || ['petal'];
    const colors = { petal: [pal.secondary, pal.soft || pal.secondary, pal.accent], marigold: ['#f4a21b', '#e5651a', '#f7c33c'], jasmine: ['#fffdf4'], star: [pal.metal], dust: [pal.metal, pal.metalHi || pal.metal] };
    let parts = '';
    const N = reduce ? 0 : (cfg.particles ?? 22);
    for (let i = 0; i < N; i++) {
      const k = kinds[i % kinds.length], c = colors[k][i % colors[k].length], s = (k === 'dust' ? 8 : 12) + ((i * 37) % 14);
      parts += `<span class="lv-p" style="--x:${(i * 47) % 100}%;--s:${s}px;--d:${9 + (i * 13) % 9}s;--dl:-${(i * 1.7) % 14}s;--o:${k === 'dust' ? .8 : .9};--r:${(i % 2 ? 1 : -1) * (200 + i * 20)}deg;--w:${10 + (i * 7) % 24}px"><i>${SHAPES[k](c)}</i></span>`;
    }
    const photos = cfg.photos || [], frame = cfg.frame || 'arch', bd = cfg.back.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
    const more = photos.length ? (cfg.galleryTitle || 'Our moments') : cfg.video ? (cfg.videoTitle || 'Our story') : '';
    wrap.innerHTML = `<div class="lv-pages"><section class="lv-page lv-hero"><div class="lv-scene"><div class="lv-eb"></div><div class="lv-card"><div class="lv-tilt"><div class="lv-zoom"><div class="lv-l lv-back">${cfg.back}</div><div class="lv-l lv-parts">${parts}</div><div class="lv-l lv-front">${cfg.front}</div></div><div class="lv-sheen"></div></div></div>
<div class="lv-fb"><div class="lv-flap"></div></div><div class="lv-env"><div class="lv-pocket"></div><button class="lv-seal" aria-label="Open the invitation">${esc(cfg.initials || '♥')}</button></div></div>
<p class="lv-hint">${esc(cfg.hint || 'Tap the seal to open')}</p>${more ? `<button class="lv-more">${esc(more)} ⌄</button>` : ''}</section>
${photos.length ? `<section class="lv-page lv-gal"><div class="lv-bd">${bd}</div><h2 class="lv-h">${esc(cfg.galleryTitle || 'Our moments')}</h2><div class="lv-dv"></div>
<div class="lv-fr lv-gf f-${frame}"><div class="lv-in">${photos.map((src, i) => `<div class="lv-sl${i ? '' : ' on'}"><img src="${esc(src)}" alt="Photo ${i + 1} of ${photos.length}" ${i > 1 ? 'loading="lazy"' : ''}></div>`).join('')}${cfg.sample ? '<span class="lv-tag">Sample photos</span>' : ''}${photos.length > 1 ? '<button class="lv-ar l" aria-label="Previous photo">‹</button><button class="lv-ar r" aria-label="Next photo">›</button>' : ''}</div></div>
${photos.length > 1 ? `<div class="lv-dots">${photos.map((_, i) => `<button aria-label="Photo ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>` : ''}</section>` : ''}
${cfg.video ? `<section class="lv-page lv-vid"><div class="lv-bd">${bd}</div><h2 class="lv-h">${esc(cfg.videoTitle || 'Our story')}</h2><div class="lv-dv"></div>
<div class="lv-fr lv-vf ${frame === 'circle' || frame === 'ornate' || frame === 'deco' ? 'f-round' : 'f-' + frame}"><div class="lv-in"><video src="${esc(cfg.video)}" playsinline preload="metadata"></video><button class="lv-play" aria-label="Play video"></button></div></div>
${cfg.videoNote ? `<p class="lv-cap">${esc(cfg.videoNote)}</p>` : ''}</section>` : ''}</div>
<div class="lv-ctrl"><button class="lv-music" aria-label="Music">♪ Pause</button><button class="lv-replay" aria-label="Replay the opening">↺ Replay</button>${cfg.maps ? `<a class="lv-map" href="${esc(cfg.maps)}" target="_blank" rel="noopener">Map</a>` : ''}</div>`;
    el.innerHTML = ''; el.appendChild(wrap);
    const q = s => wrap.querySelector(s);
    const fit = () => wrap.style.setProperty('--lv-w', el.clientWidth + 'px');
    fit(); const ro = new ResizeObserver(fit); ro.observe(el);
    const music = Music(cfg.music);
    const btn = q('.lv-music');
    const setBtn = () => { btn.textContent = music.playing ? '♪ Pause' : '♪ Play'; };
    let timers = []; const cleanup = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    function open(instant) {
      if (wrap.classList.contains('open')) return;
      if (!instant && cfg.music !== false) { try { const p = music.play(); p && p.catch && p.catch(() => {}); } catch (e) {} setBtn(); }
      if (instant || reduce) { wrap.classList.add('open', 'out', 'shown', 'lv-on'); return; }
      wrap.classList.add('open');
      later(() => wrap.classList.add('out'), 750);
      later(() => wrap.classList.add('shown'), 1750);
      later(() => wrap.classList.add('lv-on'), 1900);
    }
    function replay() { timers.forEach(clearTimeout); timers = []; q('.lv-pages').scrollTop = 0; const v = q('.lv-vid video'); if (v) v.pause(); wrap.classList.remove('open', 'out', 'shown', 'lv-on', 'zoomed'); q('.lv-zoom').style.transform = ''; music.stop(); setBtn(); }
    q('.lv-seal').onclick = e => { e.stopPropagation(); open(); };
    q('.lv-env').onclick = () => open();
    q('.lv-replay').onclick = e => { e.stopPropagation(); replay(); };
    btn.onclick = e => { e.stopPropagation(); if (music.playing) music.pause(); else { const p = music.play(); p && p.catch && p.catch(() => {}); } setBtn(); };
    // tap to zoom into the spot you tapped
    q('.lv-tilt').onclick = e => {
      if (!wrap.classList.contains('shown')) return open();
      const z = q('.lv-zoom'), r = z.getBoundingClientRect();
      if (wrap.classList.toggle('zoomed')) { z.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; z.style.transform = 'scale(1.9)'; }
      else z.style.transform = '';
    };
    // parallax: card tilts toward the pointer, layers slide at different depths; drifts by itself when idle
    let tx = 0, ty = 0, cx = 0, cy = 0, last = 0, raf = 0;
    wrap.addEventListener('pointermove', e => { const r = wrap.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; last = performance.now(); });
    const back = q('.lv-back'), front = q('.lv-front'), pt = q('.lv-parts'), tilt = q('.lv-tilt'), sheen = q('.lv-sheen');
    function tick(now) {
      if (now - last > 2500) { tx = Math.sin(now / 2300) * .45; ty = Math.cos(now / 3100) * .35; }
      cx += (tx - cx) * .06; cy += (ty - cy) * .06;
      if (wrap.classList.contains('shown')) {
        tilt.style.transform = `rotateY(${cx * 7}deg) rotateX(${-cy * 7}deg)`;
        back.style.transform = `scale(1.04) translate(${-cx * 5}px,${-cy * 5}px)`;
        front.style.transform = `translate3d(${cx * 6}px,${cy * 6}px,0)`;
        pt.style.transform = `translate3d(${cx * 22}px,${cy * 22}px,0)`;
        sheen.style.setProperty('--sx', `${50 + cx * 40}%`); sheen.style.setProperty('--sy', `${40 + cy * 40}%`);
      }
      raf = requestAnimationFrame(tick);
    }
    if (!reduce) raf = requestAnimationFrame(tick);

    // ---- gallery: crossfade with slow zoom, arrows, dots, swipe, auto-advance while visible ----
    const pages = q('.lv-pages');
    const moreBtn = q('.lv-more'); if (moreBtn) moreBtn.onclick = () => { const nx = q('.lv-gal,.lv-vid'); nx && nx.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
    const gal = q('.lv-gal');
    let gi = 0, gT = 0, galVis = false;
    if (gal) {
      const sl = [...gal.querySelectorAll('.lv-sl')], dots = [...gal.querySelectorAll('.lv-dots button')];
      const show = i => { gi = (i + sl.length) % sl.length; sl.forEach((x, k) => x.classList.toggle('on', k === gi)); dots.forEach((d, k) => d.setAttribute('aria-current', k === gi)); };
      const auto = () => { clearInterval(gT); if (galVis && sl.length > 1 && !reduce) gT = setInterval(() => show(gi + 1), 4800); };
      gal.querySelector('.lv-ar.l')?.addEventListener('click', () => { show(gi - 1); auto(); });
      gal.querySelector('.lv-ar.r')?.addEventListener('click', () => { show(gi + 1); auto(); });
      dots.forEach((d, k) => d.onclick = () => { show(k); auto(); });
      const fr = gal.querySelector('.lv-gf'); let sx = null;
      fr.style.touchAction = 'pan-y';
      fr.addEventListener('pointerdown', e => { sx = e.clientX; });
      fr.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) { show(gi + (dx < 0 ? 1 : -1)); auto(); } });
      const gio = new IntersectionObserver(es => { galVis = es[0].isIntersecting; auto(); }, { root: pages, threshold: .5 }); gio.observe(gal);
      timers.push(0); cleanup.push(() => { clearInterval(gT); gio.disconnect(); });
    }
    // ---- video: frame follows the clip's shape; music steps aside while it plays ----
    const vid = q('.lv-vid video');
    if (vid) {
      const vf = q('.lv-vf'), vpage = q('.lv-vid');
      const fitV = () => { const ar = vid.videoWidth && vid.videoHeight ? vid.videoWidth / vid.videoHeight : 16 / 9; const W = vpage.clientWidth * .88, H = vpage.clientHeight * .6; let w = Math.min(W, H * ar); vf.style.width = w + 'px'; vf.style.height = (w / ar) + 'px'; };
      vid.addEventListener('loadedmetadata', fitV); fitV(); const vro = new ResizeObserver(fitV); vro.observe(vpage); cleanup.push(() => vro.disconnect());
      let resume = false;
      q('.lv-play').onclick = e => { e.stopPropagation(); vid.controls = true; vid.play().catch(() => {}); };
      vid.addEventListener('play', () => { vf.classList.add('playing'); resume = music.playing; if (resume) { music.pause(); setBtn(); } });
      const back2 = () => { if (resume) { const p = music.play(); p && p.catch && p.catch(() => {}); resume = false; setBtn(); } };
      vid.addEventListener('pause', back2); vid.addEventListener('ended', () => { vf.classList.remove('playing'); vid.controls = false; back2(); });
      const vio = new IntersectionObserver(es => { if (!es[0].isIntersecting && !vid.paused) vid.pause(); }, { root: pages, threshold: .2 }); vio.observe(vpage); cleanup.push(() => vio.disconnect());
    }
    if (cfg.opened) open(true);
    return { open, replay, destroy() { cancelAnimationFrame(raf); ro.disconnect(); cleanup.forEach(f => f()); timers.forEach(clearTimeout); music.stop(); el.innerHTML = ''; }, music };
  }
  function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function mixHex(a, b, t) { const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }

  root.CardLive = { CSS, mount, split, Music };
})(typeof window !== 'undefined' ? window : globalThis);
