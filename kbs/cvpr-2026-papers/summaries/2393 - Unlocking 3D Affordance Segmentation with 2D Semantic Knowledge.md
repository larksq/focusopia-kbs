---
doc_type: short
full_text: sources/2393 - Unlocking 3D Affordance Segmentation with 2D Semantic Knowledge.md
---

# 2393. Unlocking 3D Affordance Segmentation with 2D Semantic Knowledge

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking 3D Affordance Segmentation with 2D Semantic Knowledge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Unlocking_3D_Affordance_Segmentation_with_2D_Semantic_Knowledge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Unlocking_3D_Affordance_Segmentation_with_2D_Semantic_Knowledge_CVPR_2026_paper.pdf

## Abstract-backed summary

Affordance segmentation aims to decompose 3D objects into parts that serve distinct functional
roles, enabling models to reason about object interactions rather than mere recognition. Existing
methods, mostly following the paradigm of 3D semantic segmentation or prompt-based frameworks,
struggle when geometric cues are weak or ambiguous, as sparse point clouds provide limited
functional information. To overcome this limitation, we leverage the rich semantic knowledge
embedded in large-scale 2D Vision Foundation Models (VFMs) to guide 3D representation learning
through a cross-modal alignment mechanism. Specifically, we propose Cross-Modal Affinity Transfer
(CMAT), a pretraining strategy that compels the 3D encoder to align with the semantic structures
induced by lifted 2D features. CMAT is driven by a core affinity alignment objective, supported by
two auxiliary losses, geometric reconstruction and feature diversity, which together encourage
structured and discriminative feature learning. Built upon the CMAT-pretrained backbone, we employ a
lightweight affordance segmentor that injects text or visual prompts into the learned 3D space
through an efficient cross-attention interface, enabling dense and prompt-aware affordance
prediction while preserving the semantic organization established during pretraining. Extensive
experiments demonstrate consistent improvements over previous state-of-the-art methods in both
accuracy and efficiency.

## Key concepts

- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2393 - Unlocking 3D Affordance Segmentation with 2D Semantic Knowledge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yu, Peng, Zelin, Wen, Changsong, Yang, Xiaokang, Shen, Wei

