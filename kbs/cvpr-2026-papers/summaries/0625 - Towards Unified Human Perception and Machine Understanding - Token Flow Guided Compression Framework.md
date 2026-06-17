---
doc_type: short
full_text: sources/0625 - Towards Unified Human Perception and Machine Understanding - Token Flow Guided Compression Framework.md
---

# 0625. Towards Unified Human Perception and Machine Understanding: Token Flow Guided Compression Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Unified Human Perception and Machine Understanding: Token Flow Guided Compression Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Towards_Unified_Human_Perception_and_Machine_Understanding_Token_Flow_Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Towards_Unified_Human_Perception_and_Machine_Understanding_Token_Flow_Guided_CVPR_2026_paper.pdf

## Abstract-backed summary

With the rapid rise of Large Vision Language Models (LVLMs) for image understanding, the objective
of image compression is gradually shifting from human visual perception to machine-oriented semantic
understanding. However, conventional learned compression techniques are optimized for pixel-level
fidelity and typically operate at fixed or rigid bitrate points, misaligned with the semantic
consistency and flexible bitrate control. This gap becomes critical in ultra-low-bitrate regimes,
where latent representations often ignore semantic relevance and struggle to disentangle meaningful
content from redundant visual details as the bitrate varies. To address these challenges, we develop
a token-based flexible compression framework, Token Flow Guided Compression (TFGC), which unifies
human- and machine-oriented objectives. TFGC supports variable bitrate control in ultra-low bitrate
regimes and enables LVLMs to directly process compressed token without image reconstruction.
Specifically, we explore token flow phenomenon in 1D token sequences and exploit it to design token
flow propagation, which predicts missing tokens by propagating contextual information from unmasked
tokens. Moreover, token semantic guidance aligns compressed representations with LVLM semantic
space, while a progressive semantic alignment training strategy further bridges the gap between
perceptual reconstruction and semantic reasoning. Experiments show that our framework achieves
state-of-the-art LVLMs understanding at comparable bitrates while maintaining satisfactory
perceptual quality.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0625 - Towards Unified Human Perception and Machine Understanding - Token Flow Guided Compression Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Li, Zhang, Yingfu, Xu, Kepeng, He, Gang, Li, Yunsong

