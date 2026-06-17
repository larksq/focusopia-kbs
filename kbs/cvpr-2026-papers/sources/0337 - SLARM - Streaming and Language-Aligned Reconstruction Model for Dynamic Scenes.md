---
doc_type: source
venue: CVPR 2026
paper_index: 337
---

# 0337. SLARM: Streaming and Language-Aligned Reconstruction Model for Dynamic Scenes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_SLARM_Streaming_and_Language-Aligned_Reconstruction_Model_for_Dynamic_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_SLARM_Streaming_and_Language-Aligned_Reconstruction_Model_for_Dynamic_Scenes_CVPR_2026_paper.pdf
- Authors: Qiu, Zhicheng, Meng, Jiarui, Luo, Tong-an, Huang, Yican, Feng, Xuan, Li, Xuanfu, Xu, Zhan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0337 - SLARM - Streaming and Language-Aligned Reconstruction Model for Dynamic Scenes]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

We propose SLARM, a feed-forward model that unifies dynamic scene reconstruction, semantic
understanding, and real-time streaming inference. SLARM captures complex, non-uniform motion through
higher-order motion modeling, trained solely on differentiable renderings without any flow
supervision. Besides, SLARM distills semantic features from LSeg to obtain language-aligned
representations. This design enables semantic querying via natural language, and the tight coupling
between semantics and geometry further enhances the accuracy and robustness of dynamic
reconstruction. Moreover, SLARM processes image sequences using window-based causal attention,
achieving stable, low-latency streaming inference without accumulating memory cost. Within this
unified framework, SLARM achieves state-of-the-art results in dynamic estimation, rendering quality,
and scene parsing, improving motion accuracy by 21%, reconstruction PSNR by 1.6 dB, and segmentation
mIoU by 20% over existing methods.

