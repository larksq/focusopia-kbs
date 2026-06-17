---
doc_type: short
full_text: sources/3052 - Vector Prism - Animating Vector Graphics by Stratifying Semantic Structure.md
---

# 3052. Vector Prism: Animating Vector Graphics by Stratifying Semantic Structure

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vector Prism: Animating Vector Graphics by Stratifying Semantic Structure
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yun_Vector_Prism_Animating_Vector_Graphics_by_Stratifying_Semantic_Structure_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yun_Vector_Prism_Animating_Vector_Graphics_by_Stratifying_Semantic_Structure_CVPR_2026_paper.pdf

## Abstract-backed summary

Scalable Vector Graphics (SVG) are central to modern web design, and the demand to animate them
continues to grow as web environments become increasingly dynamic.Yet automating the animation of
vector graphics remains challenging for vision-language models (VLMs) despite recent progress in
code generation and motion planning.VLMs routinely mis-handle SVGs, since visually coherent parts
are often fragmented into low-level shapes that offer little guidance of which elements should move
together. In this paper, we introduce a framework that recovers the semantic structure required for
reliable SVG animation and reveals the missing layer that current VLM systems overlook. This is
achieved through a statistical aggregation of multiple weak part predictions, allowing the system to
stably infer semantics from noisy predictions.By reorganizing SVGs into semantic groups, our
approach enables VLMs to produce animations with far greater coherence. Our experiments demonstrate
substantial gains over existing approaches, suggesting that semantic recovery is the key step that
unlocks robust SVG animation and supports more interpretable interactions between VLMs and vector
graphics.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3052 - Vector Prism - Animating Vector Graphics by Stratifying Semantic Structure]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yun, Jooyeol, Choo, Jaegul

