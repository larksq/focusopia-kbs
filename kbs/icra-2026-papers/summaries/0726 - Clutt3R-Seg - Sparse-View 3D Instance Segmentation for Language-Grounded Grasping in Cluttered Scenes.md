---
doc_type: short
full_text: sources/0726 - Clutt3R-Seg - Sparse-View 3D Instance Segmentation for Language-Grounded Grasping in Cluttered Scenes.md
---

# 0726. Clutt3R-Seg: Sparse-View 3D Instance Segmentation for Language-Grounded Grasping in Cluttered Scenes

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Clutt3R-Seg: Sparse-View 3D Instance Segmentation for Language-Grounded Grasping in Cluttered Scenes
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11660v1
- PDF: https://arxiv.org/pdf/2602.11660v1

## Abstract-backed summary

Reliable 3D instance segmentation is fundamental to language-grounded robotic manipulation. Its
critical application lies in cluttered environments, where occlusions, limited viewpoints, and noisy
masks degrade perception. To address these challenges, we present Clutt3R-Seg, a zero-shot pipeline
for robust 3D instance segmentation for language-grounded grasping in cluttered scenes. Our key idea
is to introduce a hierarchical instance tree of semantic cues. Unlike prior approaches that attempt
to refine noisy masks, our method leverages them as informative cues: through cross-view grouping
and conditional substitution, the tree suppresses over- and under-segmentation, yielding
view-consistent masks and robust 3D instances. Each instance is enriched with open-vocabulary
semantic embeddings, enabling accurate target selection from natural language instructions. To
handle scene changes during multi-stage tasks, we further introduce a consistency-aware update that
preserves instance correspondences from only a single post-interaction image, allowing efficient
adaptation without rescanning. Clutt3R-Seg is evaluated on both synthetic and real-world datasets,
and validated on a real robot. Across all settings, it consistently outperforms state-of-the-art
baselines in cluttered and sparse-view scenarios. Even on the most challenging heavy-clutter
sequences, Clutt3R-Seg achieves an AP@25 of 61.66, over 2.2x higher than baselines, and with only
four input views it surpasses MaskClustering with eight views by more than 2x. The code is available
at: https://github.com/jeonghonoh/clutt3r-seg.

## Key concepts

- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/0726 - Clutt3R-Seg - Sparse-View 3D Instance Segmentation for Language-Grounded Grasping in Cluttered Scenes]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jeongho Noh, Tai Hyoung Rhee, Eunho Lee, Jeongyun Kim, Sunwoo Lee, Ayoung Kim

