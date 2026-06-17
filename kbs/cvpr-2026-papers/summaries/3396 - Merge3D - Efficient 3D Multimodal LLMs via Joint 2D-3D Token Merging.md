---
doc_type: short
full_text: sources/3396 - Merge3D - Efficient 3D Multimodal LLMs via Joint 2D-3D Token Merging.md
---

# 3396. Merge3D: Efficient 3D Multimodal LLMs via Joint 2D-3D Token Merging

**Source type:** CVPR 2026 accepted paper
**Paper title:** Merge3D: Efficient 3D Multimodal LLMs via Joint 2D-3D Token Merging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Merge3D_Efficient_3D_Multimodal_LLMs_via_Joint_2D-3D_Token_Merging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Merge3D_Efficient_3D_Multimodal_LLMs_via_Joint_2D-3D_Token_Merging_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) incorporating 3D geometry demonstrate significant power in
3D scene understanding. Their primary bottleneck, however, is the substantial computational burden
associated with processing multi-view, lengthy visual token sequences. To surmount this challenge,
we propose Merge3D, a geometry-aware token merging framework that integrates both 3D geometry and 2D
semantic information. Conventional 2D compression methods, which rely solely on semantic signals,
prove inadequate for 3D tasks, as they tend to discard spatially critical tokens and damage
grounding performance. Merge3D bridges the modalities with a Semantic-Geometric Token Merger (SemGeo
Merger): 2D attention is used to select semantically salient dominant tokens, while a hybrid 2D+3D
similarity assigns and aggregates contextual tokens from spatially coherent 3D neighborhoods. This
preserves 3D structural priors and inter-frame correspondences under aggressive compression. Merge3D
achieves up to 70% visual token reduction and up to ~3xinference speedup, while retaining strong
performance on 3D grounding, captioning, and spatial reasoning benchmarks such as Scan2Cap,
CV-Bench, and BLINK.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/3396 - Merge3D - Efficient 3D Multimodal LLMs via Joint 2D-3D Token Merging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Tianbo, Yang, Xingyi, Wang, Xinchao

