---
doc_type: short
full_text: sources/3847 - From Detection to Association - Learning Discriminative Object Embeddings for Multi-Object Tracking.md
---

# 3847. From Detection to Association: Learning Discriminative Object Embeddings for Multi-Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Detection to Association: Learning Discriminative Object Embeddings for Multi-Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_From_Detection_to_Association_Learning_Discriminative_Object_Embeddings_for_Multi-Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_From_Detection_to_Association_Learning_Discriminative_Object_Embeddings_for_Multi-Object_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-end multi-object tracking (MOT) methods have recently achieved remarkable progress by
unifying detection and association within a single framework. Despite their strong detection
performance, these methods suffer from relatively low association accuracy. Through detailed
analysis, we observe that object embeddings produced by the shared DETR architecture display
excessively high inter-object similarity, as it emphasizes only category-level discrimination within
single frames. In contrast, tracking requires instance-level distinction across frames with spatial
and temporal continuity, for which current end-to-end approaches insufficiently optimize object
embeddings. To address this, we introduce FDTA (From Detection to Association), an explicit feature
refinement framework that enhances object discriminativeness across three complementary
perspectives. Specifically, we introduce a Spatial Adapter (SA) to integrate depth-aware cues for
spatial continuity, a Temporal Adapter (TA) to aggregate historical information for temporal
dependencies, and an Identity Adapter (IA) to leverage quality-aware contrastive learning for
instance-level separability. Extensive experiments demonstrate that FDTA achieves state-of-the-art
performance on multiple challenging MOT benchmarks including DanceTrack, SportsMOT, and BFT,
highlighting the effectiveness of our proposed discriminative embedding enhancement strategy. The
code is available at https://github.com/Spongebobbbbbbbbbb/FDTA.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/3847 - From Detection to Association - Learning Discriminative Object Embeddings for Multi-Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Yuqing, Yang, Yuchen, Yu, Rui, Li, Weilong, Guo, Xu, Yan, Huaicheng, Wang, Wei, Sun, Xiao

