---
doc_type: short
full_text: sources/0409 - Chorus - Multi-Teacher Pretraining for Holistic 3D Gaussian Scene Encoding.md
---

# 0409. Chorus: Multi-Teacher Pretraining for Holistic 3D Gaussian Scene Encoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chorus: Multi-Teacher Pretraining for Holistic 3D Gaussian Scene Encoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Chorus_Multi-Teacher_Pretraining_for_Holistic_3D_Gaussian_Scene_Encoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Chorus_Multi-Teacher_Pretraining_for_Holistic_3D_Gaussian_Scene_Encoding_CVPR_2026_paper.pdf

## Abstract-backed summary

While 3DGS has emerged as a high-fidelity scene representation, encoding rich, general-purpose
features directly from its primitives remains under-explored. We address this gap by introducing
Chorus, a multi-teacher pretraining framework that learns a holistic feed-forward 3D Gaussian
Splatting (3DGS) scene encoder by distilling complementary signals from 2D foundation models. Chorus
employs a shared 3D encoder and teacher-specific projectors to learn from language-aligned,
generalist, and object-aware teachers, encouraging a shared embedding space that captures signals
from high-level semantics to fine-grained structure. We evaluate Chorus on a wide range of tasks:
open-vocabulary semantic and instance segmentation, linear and decoder probing, data-efficient
supervision, as well as LLM-based Q&A. Besides 3DGS, we also test Chorus on several benchmarks that
only support point clouds by pretraining a variant using only Gaussians' centers, colors, estimated
normals. Interestingly, this encoder shows strong transfer and outperforms the point clouds baseline
while using 39.9xfewer training scenes. Finally, we propose a render-and-distill adaptation that
facilitates out-of-domain finetuning. Our code and model is released at this codebase.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0409 - Chorus - Multi-Teacher Pretraining for Holistic 3D Gaussian Scene Encoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yue, Ma, Qi, Yang, Runyi, Ma, Mengjiao, Ren, Bin, Popovic, Nikola, Sebe, Nicu, Gevers, Theo, Van Gool, Luc, Paudel, Danda Pani, Oswald, Martin R.

