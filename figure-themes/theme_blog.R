# Unchecked Expressions: ggplot2 theme.
#
#   source("path/to/blog/figure-themes/theme_blog.R")
#
#   p <- ggplot(df, aes(x, y, colour = group)) +
#     geom_point(alpha = blog_alpha[["hist"]]) +
#     scale_colour_blog() +
#     theme_blog()
#   save_blog(p, "content/posts/<slug>/figure.svg")
#
# Extracted from the matplotlib figures in archive/posts/ so that R and Python
# figures look the same on the page. Every colour below is one the site's
# figure pipeline (src/lib/figures.js) replaces with a theme variable, so the
# figure recolours for light and dark mode. Pick a colour outside those maps
# and it keeps that colour in both modes.
#
# Sizes are in points to match the matplotlib style. Save at 7 in wide
# (the default here) and the text lands at the same size as in Python figures.

library(ggplot2)

# Colours the site recolours (DATA_COLOR_MAP). Placeholders: on the page each
# becomes the palette slot in the comment, with different values per mode.
blog_colours <- c(
  "#440154", # --cat-1  blue / blue
  "#21918c", # --cat-2  orange-red / orange
  "#5ec962", # --cat-3  green / purple
  "#3b528b", # --cat-4  amber / green
  "#fde725", # --cat-5  pink / cyan
  "#d95f02" # --cat-6  green / gold
)

# Not #000000: svglite leaves black strokes to its own <style> block, which the
# pipeline strips, so black axis lines and ticks would vanish on the page.
# ggplot's grey20 is written on every element and maps to --ink all the same.
blog_ink <- "#333333" # --ink      text, axis lines, ticks
blog_divider <- "#b0b0b0" # --divider  grid
blog_paper <- "#ffffff" # --tile     fills that should match the page tile

# Colours that keep their value in both modes, for labels on a raster.
# Pure white would become the tile colour.
blog_fixed_light <- "#fafafa"
blog_fixed_dark <- "#101010"

# Opacity levels used across the archive.
blog_alpha <- c(
  hist = 0.85, # histograms, bars, scatter of a few hundred points
  points = 0.6, # jittered or strip points
  dense = 0.45, # many overlapping points behind a summary
  band = 0.08 # shaded intervals
)

# Annotation text size for annotate("text", size = ...), which takes mm.
blog_annotation_size <- 9 / .pt

# Figure sizes (inches), matching the Python figures.
blog_figsize <- list(single = c(7, 3.8), wide = c(9.5, 3.8), grid = c(9.5, 5.7))

# ggplot linewidth is in units of about 0.75 mm; convert from points so the
# numbers here match the matplotlib style.
pt_lw <- function(pt) pt / (.pt * 72 / 96)

# Dashed reference lines: thresholds, nulls, y = x.
#   geom_hline(yintercept = 0.05, linetype = "dashed",
#              colour = blog_ink, alpha = 0.75, linewidth = pt_lw(1.3))
blog_reference <- list(
  linetype = "dashed",
  colour = blog_ink,
  alpha = 0.75,
  linewidth = pt_lw(1.3)
)

theme_blog <- function(
  base_size = 11,
  base_family = "",
  values_grid_only = FALSE,
  value_axis = c("y", "x")
) {
  value_axis <- match.arg(value_axis)
  rel_pt <- function(pt) rel(pt / 11)

  t <- theme_minimal(base_size = base_size, base_family = base_family) +
    theme(
      # Text: one size for everything the reader must read
      text = element_text(colour = blog_ink),
      axis.text = element_text(colour = blog_ink, size = rel(1)),
      axis.title = element_text(colour = blog_ink, size = rel(1)),
      plot.title = element_text(
        size = rel_pt(10.5),
        face = "plain",
        hjust = 0.5
      ),
      strip.text = element_text(
        colour = blog_ink,
        size = rel_pt(10.5),
        face = "plain"
      ),
      legend.text = element_text(colour = blog_ink, size = rel_pt(9.5)),
      legend.title = element_text(colour = blog_ink, size = rel_pt(10)),

      # Frame: left and bottom axis lines, outward ticks
      axis.line = element_line(colour = blog_ink, linewidth = pt_lw(0.8)),
      axis.ticks = element_line(colour = blog_ink, linewidth = pt_lw(0.8)),
      axis.ticks.length = unit(3.5, "pt"),

      # Grid: faint, major lines only
      panel.grid.major = element_line(
        colour = alpha(blog_divider, 0.45),
        linewidth = pt_lw(0.6)
      ),
      panel.grid.minor = element_blank(),

      # Transparent everywhere: no panel, plot, legend or strip boxes
      panel.background = element_blank(),
      plot.background = element_blank(),
      legend.background = element_blank(),
      legend.key = element_blank(),
      strip.background = element_blank()
    )

  # Bars and histograms: gridlines on the value axis only.
  if (values_grid_only) {
    t <- t +
      if (value_axis == "y") {
        theme(panel.grid.major.x = element_blank())
      } else {
        theme(panel.grid.major.y = element_blank())
      }
  }

  # ggplot2 4.0 can carry the palette and default geom look in the theme,
  # so plain geom_line() and colour = group already use the blog colours.
  if (utils::packageVersion("ggplot2") >= "4.0.0") {
    t <- t +
      theme(
        palette.colour.discrete = blog_colours,
        palette.fill.discrete = blog_colours,
        geom = element_geom(
          ink = blog_ink,
          paper = blog_paper,
          accent = blog_colours[[1]],
          linewidth = pt_lw(2),
          pointsize = 1.8
        )
      )
  }

  t
}

scale_colour_blog <- function(...) {
  scale_colour_manual(values = blog_colours, ...)
}
scale_fill_blog <- function(...) scale_fill_manual(values = blog_colours, ...)
scale_color_blog <- scale_colour_blog

# For an ORDERED series (doses, depths, ratios). By default these become
# unrelated --cat-* hues: register the figure in ORDERED_FIGURES
# (src/lib/figures.js) and map them to --seq-1 ... --seq-5 for the ramp.
blog_ordered <- function(n) {
  if (n > 5) {
    stop("the --seq-* ramp has five steps")
  }
  blog_colours[seq_len(n)]
}

# svglite writes real <text> and compact markup; the base svg() device does not.
save_blog <- function(plot, path, width = 7, height = 3.8) {
  ggsave(
    path,
    plot = plot,
    device = svglite::svglite,
    width = width,
    height = height,
    bg = "transparent"
  )
}
