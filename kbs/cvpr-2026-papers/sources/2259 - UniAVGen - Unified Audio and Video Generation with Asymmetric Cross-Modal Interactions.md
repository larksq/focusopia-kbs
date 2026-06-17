---
doc_type: source
venue: CVPR 2026
paper_index: 2259
---

# 2259. UniAVGen: Unified Audio and Video Generation with Asymmetric Cross-Modal Interactions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniAVGen_Unified_Audio_and_Video_Generation_with_Asymmetric_Cross-Modal_Interactions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniAVGen_Unified_Audio_and_Video_Generation_with_Asymmetric_Cross-Modal_Interactions_CVPR_2026_paper.pdf
- Authors: Zhang, Guozhen, Zhou, Zixiang, Hu, Teng, Peng, Ziqiao, Zhang, Youliang, Chen, Yi, Zhou, Yuan, Lu, Qinglin, Wang, Limin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2259 - UniAVGen - Unified Audio and Video Generation with Asymmetric Cross-Modal Interactions]]

## Concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Due to the lack of effective cross-modal modeling, existing open-source audio-video generation
methods often exhibit compromised lip synchronization and insufficient semantic consistency. To
mitigate these drawbacks, we propose UniAVGen, a unified framework for human-centric joint audio and
video generation. UniAVGen is anchored in a dual-branch joint synthesis architecture, incorporating
two parallel Diffusion Transformers (DiTs) to build a cohesive cross-modal latent space. At its
heart lies an Asymmetric Cross-Modal Interaction mechanism, which enables bidirectional, temporally
aligned cross-attention, thus ensuring precise spatiotemporal synchronization and semantic
consistency. Furthermore, this cross-modal interaction is augmented by a Face-Aware Modulation (FAM)
module, which dynamically prioritizes salient regions in the interaction process. To enhance
generative fidelity during inference, we additionally introduce Modality-Aware Classifier-Free
Guidance (MA-CFG), a novel strategy that explicitly amplifies cross-modal correlation signals.
Notably, UniAVGen's robust joint synthesis design enables the seamless unification of pivotal
audio-visual tasks within a single model. Furthermore, we demonstrate that joint multi-task training
can further boost the performance of joint generation. Comprehensive experiments validate that, with
far fewer training samples (1.3M vs. 30.1M), UniAVGen delivers overall advantages in audio-video
synchronization, timbre consistency, and emotion consistency.

