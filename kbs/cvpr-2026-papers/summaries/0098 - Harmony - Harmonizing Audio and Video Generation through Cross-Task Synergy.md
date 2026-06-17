---
doc_type: short
full_text: sources/0098 - Harmony - Harmonizing Audio and Video Generation through Cross-Task Synergy.md
---

# 0098. Harmony: Harmonizing Audio and Video Generation through Cross-Task Synergy

**Source type:** CVPR 2026 accepted paper
**Paper title:** Harmony: Harmonizing Audio and Video Generation through Cross-Task Synergy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Harmony_Harmonizing_Audio_and_Video_Generation_through_Cross-Task_Synergy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Harmony_Harmonizing_Audio_and_Video_Generation_through_Cross-Task_Synergy_CVPR_2026_paper.pdf

## Abstract-backed summary

The synthesis of synchronized audio-visual content is a key challenge in generative AI, with
open-source models facing challenges in robust audio-video alignment. Our analysis reveals that this
issue is rooted in three fundamental challenges of the joint diffusion process: (1) Correspondence
Drift, where concurrently evolving noisy latents impede stable learning of alignment; (2)
inefficient global attention mechanisms that fail to capture fine-grained temporal cues; and (3) the
intra-modal bias of conventional Classifier-Free Guidance (CFG), which enhances conditionality but
not cross-modal synchronization.To overcome these challenges, we introduce Harmony, a novel
framework that mechanistically enforces audio-visual synchronization. We first propose a Cross-Task
Synergy training paradigm to mitigate drift by leveraging strong supervisory signals from
audio-driven video and video-driven audio generation tasks. Then, we design a Global-Local Decoupled
Interaction Module for efficient and precise temporal-style alignment. Finally, we present a novel
Synchronization-Enhanced CFG (SyncCFG) that explicitly isolates and amplifies the alignment signal
during inference. Extensive experiments demonstrate that Harmony establishes a new state-of-the-art,
significantly outperforming existing methods in both generation fidelity and, critically, in
achieving fine-grained audio-visual synchronization.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0098 - Harmony - Harmonizing Audio and Video Generation through Cross-Task Synergy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Teng, Yu, Zhentao, Zhang, Guozhen, Su, Zihan, Zhou, Zhengguang, Zhang, Youliang, Zhou, Yuan, Lu, Qinglin, Yi, Ran

