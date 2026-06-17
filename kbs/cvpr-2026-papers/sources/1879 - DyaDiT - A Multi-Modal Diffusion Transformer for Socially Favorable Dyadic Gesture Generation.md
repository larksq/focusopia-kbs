---
doc_type: source
venue: CVPR 2026
paper_index: 1879
---

# 1879. DyaDiT: A Multi-Modal Diffusion Transformer for Socially Favorable Dyadic Gesture Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_DyaDiT_A_Multi-Modal_Diffusion_Transformer_for_Socially_Favorable_Dyadic_Gesture_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_DyaDiT_A_Multi-Modal_Diffusion_Transformer_for_Socially_Favorable_Dyadic_Gesture_CVPR_2026_paper.pdf
- Authors: Peng, Yichen, Song, Jyun-Ting, Jung, Siyeol, blank, Ulsan National Institute of Science & Technology, Liu, Ruofan, Liu, Haiyang, Chu, Xuangeng, Liu, Ruicong, Wu, Erwin, Koike, Hideki, Kitani, Kris
- Local PDF: not downloaded

## Linked summary

- [[summaries/1879 - DyaDiT - A Multi-Modal Diffusion Transformer for Socially Favorable Dyadic Gesture Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Abstract

Generating realistic conversational gestures are essential for achieving natural, socially engaging
interactions with digital humans. However, existing methods typically map a single audio stream to a
single speaker's motion, without considering social context or modeling the mutual dynamics between
two people engaging in conversation. We present DyaDiT, a multi-modal diffusion transformer that
generates contextually appropriate human motion from dyadic audio signals. Trained on Seamless
Interaction Dataset, DyaDiT takes dyadic audio with optional social-context tokens to produce
context-appropriate motion. It fuses information from both speakers to capture interaction dynamics,
uses a motion dictionary to encode motion priors, and can optionally utilize the conversational
partner's gestures to produce more responsive motion. We evaluate DyaDiT on standard motion
generation metrics and conduct quantitative user studies, demonstrating that it not only surpasses
existing methods on objective metrics but is also strongly preferred by users, highlighting its
robustness and socially favorable motion generation. Code and models will be released upon
acceptance.

