---
doc_type: source
venue: CVPR 2026
paper_index: 3508
---

# 3508. InfinityHuman: Towards Long-Term Audio-Driven Human Animation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_InfinityHuman_Towards_Long-Term_Audio-Driven_Human_Animation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_InfinityHuman_Towards_Long-Term_Audio-Driven_Human_Animation_CVPR_2026_paper.pdf
- Authors: Li, Xiaodi, Xie, Pan, Ren, Yi, Gan, Qijun, Zhang, Chen, Kong, Fangyuan, Yin, Xiang, Yuan, Zehuan, Peng, Bingyue
- Local PDF: not downloaded

## Linked summary

- [[summaries/3508 - InfinityHuman - Towards Long-Term Audio-Driven Human Animation]]

## Concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Abstract

Audio-driven human animation has attracted wide attention thanks to its practical applications.
However, critical challenges remain in generating high-resolution, long-duration videos with
consistent appearance and natural hand motions. Existing methods extend videos using overlapping
motion frames but suffer from error accumulation, leading to identity drift, color shifts, and scene
instability. Additionally, hand movements are poorly modeled, resulting in noticeable distortions
and misalignment with the audio. In this work, we propose InfinityHuman, a coarse-to-fine framework
that first generates audio-synchronized representations, then progressively refines them into
high-resolution, long-duration videos using a pose-guided refiner. Since pose sequences are
decoupled from appearance and resist temporal degradation, our pose-guided refiner employs stable
poses and the initial frame as a visual anchor to reduce drift and improve lip synchronization.
Moreover, to enhance semantic accuracy and gesture realism, we introduce a hand-specific reward
mechanism trained with high-quality hand motion data. Experiments on the EMTD and HDTF datasets show
that InfinityHuman achieves state-of-the-art performance in video quality, identity preservation,
hand accuracy, and lip-sync. Ablation studies further confirm the effectiveness of each module. And
our project page is available at https://infinityhuman.github.io/.

