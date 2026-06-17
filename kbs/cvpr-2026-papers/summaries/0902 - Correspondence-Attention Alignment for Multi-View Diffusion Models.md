---
doc_type: short
full_text: sources/0902 - Correspondence-Attention Alignment for Multi-View Diffusion Models.md
---

# 0902. Correspondence-Attention Alignment for Multi-View Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Correspondence-Attention Alignment for Multi-View Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_Correspondence-Attention_Alignment_for_Multi-View_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_Correspondence-Attention_Alignment_for_Multi-View_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view diffusion models have recently emerged as a powerful paradigm for novel view synthesis,
yet the underlying mechanism that enables their view consistency remains unclear. In this work, we
first verify that the attention maps of these models acquire geometric correspondence throughout
training, attending to the geometrically corresponding regions across reference and target views for
view-consistent generation. However, this correspondence signal remains incomplete, with its
accuracy degrading under large viewpoint changes. Building on these findings, we introduce CAMEO, a
simple yet effective training technique that directly supervises attention maps using geometric
correspondence to enhance both the training efficiency and generation quality of multi-view
diffusion models. Notably, supervising a single attention layer is sufficient to guide the model
toward learning precise correspondences, thereby preserving the geometry and structure of reference
images, accelerating convergence, and improving novel view synthesis performance. CAMEO reduces the
number of training iterations required for convergence by half while achieving superior performance
at the same iteration counts. We further demonstrate that CAMEO is model-agnostic and can be applied
to any multi-view diffusion model. Project page is available at
https://cvlab-kaist.github.io/CAMEO/.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0902 - Correspondence-Attention Alignment for Multi-View Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kwon, Minkyung, Choi, Jinhyeok, Park, Jiho, Jeon, Seonghu, Jang, Jinhyuk, Seo, Junyoung, Kwak, Minseop, Kim, Jin-Hwa, Kim, Seungryong

