---
doc_type: short
full_text: sources/1010 - MotionHiFlow - Text-to-Motion via Hierarchical Flow Matching.md
---

# 1010. MotionHiFlow: Text-to-Motion via Hierarchical Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionHiFlow: Text-to-Motion via Hierarchical Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MotionHiFlow_Text-to-Motion_via_Hierarchical_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MotionHiFlow_Text-to-Motion_via_Hierarchical_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-motion generation aims to generate 3D human motions that are tightly aligned with the input
text while remaining physically plausible and rich in fine-grained detail. Although recent
approaches can produce complex and natural movements, they usually operate at only one temporal
scale, which limits both semantic alignment and temporal coherence. Inspired by the fact that
complex motions are conceptualized hierarchically rather than at a single temporal scale in the
human cognitive system, we propose MotionHiFlow, a hierarchical flow matching framework to generate
motion progressively by constructing flow path from low to high temporal scales. The flows at lower
scales capture high-level semantics and coarse motion structures, while flows at higher scales
refine temporal details. To link the flows across scales, we introduce a novel cross-scale
transition process, ensuring continuity and preserving noise consistency. Furthermore, by
integrating a Text-Motion Diffusion Transformer and a topology-aware Motion VAE, MotionHiFlow
explicitly models structural dependencies among joints via joint-aware positional encoding and
skeletal topology, enabling precise semantic alignment alongside fine-grained motion details.
Extensive experiments on HumanML3D and KIT-ML benchmarks demonstrate state-of-the-art performance,
with ablation studies confirming the effectiveness of the hierarchical design and key components.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/1010 - MotionHiFlow - Text-to-Motion via Hierarchical Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Heng, Lin, Xiaotong, Zeng, Ling-An, Kang, Yulei, Li, Shuai, Hu, Jian-Fang

