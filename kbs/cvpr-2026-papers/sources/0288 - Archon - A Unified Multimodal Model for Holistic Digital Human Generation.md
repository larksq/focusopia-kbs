---
doc_type: source
venue: CVPR 2026
paper_index: 288
---

# 0288. Archon: A Unified Multimodal Model for Holistic Digital Human Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bao_Archon_A_Unified_Multimodal_Model_for_Holistic_Digital_Human_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bao_Archon_A_Unified_Multimodal_Model_for_Holistic_Digital_Human_Generation_CVPR_2026_paper.pdf
- Authors: Bao, Chong, Liu, Shichen, Yu, Lijun, Futschik, David, Moschoglou, Stylianos, Srivastava, Shefali, Bai, Ziqian, Tan, Feitong, Zhang, Guofeng, Cui, Zhaopeng, Fanello, Sean, Zhang, Yinda
- Local PDF: not downloaded

## Linked summary

- [[summaries/0288 - Archon - A Unified Multimodal Model for Holistic Digital Human Generation]]

## Concepts

- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/human-avatars|Human Avatars]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Digital humans are fundamental to immersive interaction, yet creating a unified model for holistic
modalities, including text, audio, motion, and visual content, remains an open challenge. In this
paper, we present Archon, a fully pretrained, human-centric unified multimodal model for holistic
avatar generation. Archon unifies seven modalities with modality-specific tokenizers, and a native
autoregressive unified multimodal model pretrained on synchronized modalities and 72 diverse tasks
to model holistic joint distributions. To address the token explosion challenge in high-fidelity
talking videos, we introduce a memory-efficient semantic video reparameterization, achieving 4x
token reduction while preserving fine-grained dynamics, coupled with a semantic-driven video
diffusion decoder. We further propose a "Thinking in Modality" that decomposes ambiguous cross-modal
tasks into stepwise thinking in an alternative chain of modality, progressively enhancing fidelity
and controllability. Extensive experiments demonstrate that Archon achieves superior or comparable
performance across diverse digital human generation tasks, validating the effectiveness of our
unified framework.

