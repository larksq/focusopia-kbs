---
doc_type: short
full_text: sources/0057 - PR-IQA - Partial-Reference Image Quality Assessment for Diffusion-Based Novel View Synthesis.md
---

# 0057. PR-IQA: Partial-Reference Image Quality Assessment for Diffusion-Based Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** PR-IQA: Partial-Reference Image Quality Assessment for Diffusion-Based Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_PR-IQA_Partial-Reference_Image_Quality_Assessment_for_Diffusion-Based_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_PR-IQA_Partial-Reference_Image_Quality_Assessment_for_Diffusion-Based_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models are promising for sparse-view novel view synthesis (NVS), as they can generate
pseudo-ground-truth views to aid 3D reconstruction pipelines like 3D Gaussian Splatting (3DGS).
However, these synthesized images often contain photometric and geometric inconsistencies, and their
direct use for supervision can impair reconstruction. To address this, we propose Partial-Reference
Image Quality Assessment (PR-IQA), a framework that evaluates diffusion-generated views using
reference images from different poses, eliminating the need for ground truth. PR-IQA first computes
a geometrically consistent partial quality map in overlapping regions. It then performs quality
completion to inpaint this partial map into a dense, full-image map. This completion is achieved via
a cross-attention mechanism that incorporates reference-view context, ensuring cross-view
consistency and enabling thorough quality assessment. When integrated into a diffusion-augmented
3DGS pipeline, PR-IQA restricts supervision to high-confidence regions identified by its quality
maps. Experiments demonstrate that PR-IQA outperforms existing IQA methods, achieving
full-reference-level accuracy without ground-truth supervision. Thus, our quality-aware 3DGS
approach more effectively filters inconsistencies, producing superior 3D reconstructions and NVS
results.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0057 - PR-IQA - Partial-Reference Image Quality Assessment for Diffusion-Based Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Inseong, Lee, Siwoo, Nam, Seung-Hun, Song, Soohwan

