---
doc_type: short
full_text: sources/3627 - Hear What You See - Video-to-Audio Generation with Diffusion Transformer and Semantic-Temporal Alignment-Ranked Direct Preference Optimizati.md
---

# 3627. Hear What You See: Video-to-Audio Generation with Diffusion Transformer and Semantic-Temporal Alignment-Ranked Direct Preference Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hear What You See: Video-to-Audio Generation with Diffusion Transformer and Semantic-Temporal Alignment-Ranked Direct Preference Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Hear_What_You_See_Video-to-Audio_Generation_with_Diffusion_Transformer_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Hear_What_You_See_Video-to-Audio_Generation_with_Diffusion_Transformer_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating high-fidelity audio that is both semantically meaningful and temporally synchronized with
silent videos remains a challenging problem in video-to-audio generation. Existing approaches often
fail to capture fine-grained temporal correspondence between visual events and audio dynamics,
leading to unrealistic or desynchronized outputs. To address these limitations, we propose
VisioSonic, a Video-Aligned Sound generation framework that unifies flow-matching diffusion and
preference-guided alignment. VisioSonic introduces a multimodal conditioning module that jointly
leverages video frames and textual cues to provide semantic and frame-level temporal guidance. A
co-attention diffusion transformer efficiently fuses visual and audio representations, enabling
content-aware sound synthesis with minimal computation costs. To further enhance alignment beyond
supervised training, we introduce Semantic-Temporal Alignment Ranked Direct Preference Optimization
(STAR-DPO), a novel preference-learning paradigm that automatically generates audio candidates,
ranks them based on both semantic and temporal alignment, and subsequently fine-tunes the diffusion
model using the derived preference pairs. Extensive experiments on various benchmarks demonstrate
that VisioSonic achieves state-of-the-art audio-video synchronization and audio fidelity while using
the fewest trainable parameters among competing approaches. Project page:
https://kaiw7.github.io/VisioSonic/

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3627 - Hear What You See - Video-to-Audio Generation with Diffusion Transformer and Semantic-Temporal Alignment-Ranked Direct Preference Optimizati]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Kai, Zhou, Tao, Lei, Jiayi, Wang, Jing, Zhao, Jinman, Pian, Weiguo, Cheng, Yuan, Tian, Yapeng, Gao, Peng, Fu, Bin, Liu, Yihao, Hatzinakos, Dimitrios, Cao, Yuewen

