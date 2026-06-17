---
doc_type: short
full_text: sources/1354 - Semantic Noise Reduction via Teacher-Guided Dual-Path Audio-Visual Representation Learning.md
---

# 1354. Semantic Noise Reduction via Teacher-Guided Dual-Path Audio-Visual Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Noise Reduction via Teacher-Guided Dual-Path Audio-Visual Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Semantic_Noise_Reduction_via_Teacher-Guided_Dual-Path_Audio-Visual_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Semantic_Noise_Reduction_via_Teacher-Guided_Dual-Path_Audio-Visual_Representation_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in audio-visual representation learning have shown the value of combining
contrastive alignment with masked reconstruction. However, jointly optimizing these objectives in a
single forward pass forces the contrastive branch to rely on randomly visible patches designed for
reconstruction rather than cross-modal alignment, introducing semantic noise and optimization
interference. We propose TG-DP, a Teacher-Guided Dual-Path framework that decouples reconstruction
and alignment into separate optimization paths. By disentangling the masking regimes of the two
branches, TG-DP enables the contrastive pathway to use a visibility pattern better suited to
cross-modal alignment. A teacher model further provides auxiliary guidance for organizing visible
tokens in this branch, helping reduce interference and stabilize cross-modal representation
learning. TG-DP achieves state-of-the-art performance in zero-shot retrieval. On AudioSet, it
improves R@1 from 35.2% to 37.4% for video-to-audio retrieval and from 27.9% to 37.1% for
audio-to-video retrieval. The learned representations also remain semantically robust, achieving
state-of-the-art linear-probe performance on AS20K and VGGSound. Taken together, our results suggest
that decoupling multimodal objectives and introducing teacher-guided structure into the contrastive
pathway provide an effective framework for improving large-scale audio-visual pretraining.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]

## Source note

- [[sources/1354 - Semantic Noise Reduction via Teacher-Guided Dual-Path Audio-Visual Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Linge, Chen, Yingying, Zhu, Bingke, Zhou, Lu, Wang, Jinqiao

