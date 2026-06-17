---
doc_type: source
venue: CVPR 2026
paper_index: 622
---

# 0622. CanonCGT: Reference-Based Color Grading via Canonical Pivot Representation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ko_CanonCGT_Reference-Based_Color_Grading_via_Canonical_Pivot_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ko_CanonCGT_Reference-Based_Color_Grading_via_Canonical_Pivot_Representation_CVPR_2026_paper.pdf
- Authors: Ko, Jinwon, Ko, Keunsoo, Kim, Chang-Su
- Local PDF: not downloaded

## Linked summary

- [[summaries/0622 - CanonCGT - Reference-Based Color Grading via Canonical Pivot Representation]]

## Concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Reference-based color grading aims to reproduce the tonal mood and lighting of a reference while
preserving color harmony and scene structure. Existing photorealistic and filter-based methods often
produce unstable tone mappings --- over-shifting or inconsistently retaining colors --- leading to
unnatural results. We propose CanonCGT, a two-stage framework built on a canonical pivot --- a
style-neutral intermediate representation for stable color mapping. The first stage canonicalizes
the input by removing intrinsic tonal bias, and the second color-grades it to match the reference
style. A dual-phase training scheme, DP-CGT, combines supervised preset learning with
self-supervised refinement on unpaired photographs. CanonCGT delivers photorealistic and tonally
consistent results across diverse datasets, surpassing state-of-the-art methods in stability and
visual fidelity. Our codes are available at \href https://github.com/Jinwon-Ko/CanonCGT
https://github.com/Jinwon-Ko/CanonCGT .

