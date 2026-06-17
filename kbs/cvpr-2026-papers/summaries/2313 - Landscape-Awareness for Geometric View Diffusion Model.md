---
doc_type: short
full_text: sources/2313 - Landscape-Awareness for Geometric View Diffusion Model.md
---

# 2313. Landscape-Awareness for Geometric View Diffusion Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Landscape-Awareness for Geometric View Diffusion Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Landscape-Awareness_for_Geometric_View_Diffusion_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Landscape-Awareness_for_Geometric_View_Diffusion_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate camera viewpoint estimation under sparse-view conditions remains challenging, particularly
in two-view scenarios. Recent approaches leverage diffusion models such as Zero123 to synthesize
novel views conditioned on relative viewpoint, showing promising results when repurposed for
viewpoint estimation via optimization with MSE loss. However, existing methods often suffer from
non-convex loss landscape with numerous local minima, making them sensitive to initialization and
reliant on naive multi-start strategies. We analyze these optimization challenges and visualize
failure cases, showing that geometric ambiguities, such as symmetry and self-similarity, can mislead
gradient-based updates toward incorrect viewpoints. To address these limitations, we propose a
score-based method that reshapes the optimization landscape to guide updates toward the ground-truth
viewpoint, followed by a refinement stage using a viewpoint-conditioned diffusion model. Experiments
show that our method improves convergence, reduces reliance on brute-force sampling, and achieves
competitive accuracy with higher sample-efficiency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2313 - Landscape-Awareness for Geometric View Diffusion Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yan-Ting, Chen, Hao-Wei, Hsiao, Tsu-Ching, Lee, Chun-Yi

