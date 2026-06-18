# Understanding vs. Generation: Navigating Optimization Dilemma in Multimodal Models

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Understanding vs. Generation: Navigating Optimization Dilemma in Multimodal Models
- OpenReview: https://openreview.net/forum?id=1smez00sCm
- PDF URL: https://openreview.net/pdf/9cb37af2c704524d6bfbc2e5a20fe21cd4b20884.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0044__1smez00sCm__understanding-vs-generation-navigating-optimization-dilemma-in-multimodal-models.pdf
- Local PDF status: existing (2328370 bytes)
- Venue: ICLR 2026 Poster
- Primary area: applications to computer vision, audio, language, and other modalities
- Authors: Sen Ye, Mengde Xu, Shuyang Gu, Di He, Liwei Wang, Winston Hu
- Keywords: Unified Multimodal Large Models, Text-to-image generation, Reasoning Models

## TLDR
No TLDR provided.

## Abstract
Current research in multimodal models faces a key challenge where enhancing generative capabilities often comes at the expense of understanding, and vice versa. We analyzed this trade-off and identify the primary cause might be the potential conflict between generation and understanding, which creates a competitive dynamic within the model. To address this, we propose the Reason-Reflect-Refine (R3) framework. This innovative algorithm re-frames the single-step generation task into a multi-step process of "generate-understand-regenerate". By explicitly leveraging the model's understanding capability during generation, we successfully mitigate the optimization dilemma, achieved stronger generation results and improved understanding ability which are related to the generation process. This offers valuable insights for designing next-generation unified multimodal models.
