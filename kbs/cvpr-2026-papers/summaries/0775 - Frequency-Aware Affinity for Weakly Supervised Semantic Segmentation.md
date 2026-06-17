---
doc_type: short
full_text: sources/0775 - Frequency-Aware Affinity for Weakly Supervised Semantic Segmentation.md
---

# 0775. Frequency-Aware Affinity for Weakly Supervised Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Frequency-Aware Affinity for Weakly Supervised Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Frequency-Aware_Affinity_for_Weakly_Supervised_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Frequency-Aware_Affinity_for_Weakly_Supervised_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly Supervised Semantic Segmentation (WSSS) typically utilizes Class Activation Maps (CAMs) to
provide the pixel-wise localization. However, CAMs tend to activate only the most discriminative
regions, leading to suboptimal WSSS performance. Although existing CAM refinement methods leverage
pair-wise relations in affinity to expand the activation regions, these affinities derived from
Vision Transformer (ViTs) exhibit a smoothing property, neglecting crucial high-frequency relations
and failing to accurately refine object boundaries. In this work, we propose the Dual
Frequency-Aware framework (DFA) to address this limitation. Specifically, the Low-Frequency-Aware
Alignment (LFAA) generates low-frequency-aware affinity that captures salient semantic relations to
enhance object interior semantic consistency on CAMs, while the High-Frequency-Aware Rectification
(HFAR) module produces high-frequency-aware affinity that models precise relations to preserve
object boundary structure on CAMs. By effectively integrating these two complementary affinities, we
design a novel Frequency-Guided (FG) CAM Generation based on Optimal Transport theory, which
significantly omits the complex refinement process. Extensive experiments demonstrate that our DFA
framework achieves state-of-the-art performance on both PASCAL VOC and MS COCO benchmarks. Code will
be released.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0775 - Frequency-Aware Affinity for Weakly Supervised Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Ziqian, Qiu, Xianglin, Zhao, Xinqiao, Wang, Xiaolei, Zhang, Quan, Xiao, Jimin

