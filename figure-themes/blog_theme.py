"""Unchecked Expressions: matplotlib theme.

    import sys; sys.path.append("path/to/blog/figure-themes")
    import blog_theme as bt

    bt.use()
    fig, ax = plt.subplots()                      # 7 x 3.8 in
    ax.hist(x, bins=30, alpha=bt.ALPHA["hist"])   # first colour: --cat-1
    ax.axvline(0.05, **bt.REFERENCE)
    bt.values_grid_only(ax)                       # bars/histograms
    bt.save(fig, "content/posts/<slug>/figure.svg")

The style is in blog.mplstyle. This module adds the parts an rcParam
cannot hold: the palette by name, the opacity levels the posts use, the
reference-line look and the figure sizes.
"""

from pathlib import Path

import matplotlib.pyplot as plt

STYLE = Path(__file__).with_name("blog.mplstyle")

# Colours the site recolours (src/lib/figures.js, DATA_COLOR_MAP). These are
# placeholders: on the page each one becomes the palette slot named in the
# comment, with a different value in light and dark mode.
CAT = [
    "#440154",  # --cat-1  blue / blue
    "#21918c",  # --cat-2  orange-red / orange
    "#5ec962",  # --cat-3  green / purple
    "#3b528b",  # --cat-4  amber / green
    "#fde725",  # --cat-5  pink / cyan
    "#d95f02",  # --cat-6  green / gold
]

# Chrome colours (DEFAULT_COLOR_MAP).
INK = "#000000"  # --ink
DIVIDER = "#b0b0b0"  # --divider

# Colours that keep their value in both modes, for labels printed on a
# raster (a heatmap cell, say). Pure white would become the tile colour.
FIXED_LIGHT = "#fafafa"
FIXED_DARK = "#101010"

# Opacity levels used across the archive.
ALPHA = {
    "hist": 0.85,  # histograms, bars, scatter of a few hundred points
    "points": 0.6,  # jittered or strip points
    "dense": 0.45,  # many overlapping points behind a summary
    "band": 0.08,  # shaded intervals
}

# Dashed reference lines: thresholds, nulls, y = x.
REFERENCE = {"color": INK, "linestyle": "--", "linewidth": 1.3, "alpha": 0.75}

# Text placed with ax.text / ax.annotate.
ANNOTATION_SIZE = 9

# Figure sizes (inches), as measured from the archive (about 504 and 684 pt wide).
FIGSIZE = {
    "single": (7, 3.8),  # one panel
    "wide": (9.5, 3.8),  # two or three panels side by side
    "grid": (9.5, 5.7),  # 2 x 2 panels
}


def use():
    """Apply the blog style to every figure made after this call."""
    plt.style.use(STYLE)


def values_grid_only(ax, value_axis="y"):
    """Keep gridlines on the value axis only, as the bar and histogram figures do."""
    ax.grid(axis="x" if value_axis == "y" else "y", visible=False)


def ordered(n):
    """n colours for an ORDERED series (doses, depths, ratios).

    They are the first n categorical colours, so by default they become
    unrelated --cat-* hues. Register the figure in ORDERED_FIGURES
    (src/lib/figures.js) and map these colours to --seq-1 ... --seq-5 to get
    the one-hue ramp instead.
    """
    if n > 5:
        raise ValueError("the --seq-* ramp has five steps")
    return CAT[:n]


def save(fig, path):
    """Save an SVG the figure pipeline can recolour."""
    fig.savefig(path, format="svg", transparent=True, bbox_inches="tight")
    plt.close(fig)
