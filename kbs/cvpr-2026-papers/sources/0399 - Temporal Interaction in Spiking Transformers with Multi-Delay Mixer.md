---
doc_type: source
venue: CVPR 2026
paper_index: 399
---

# 0399. Temporal Interaction in Spiking Transformers with Multi-Delay Mixer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Temporal_Interaction_in_Spiking_Transformers_with_Multi-Delay_Mixer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Temporal_Interaction_in_Spiking_Transformers_with_Multi-Delay_Mixer_CVPR_2026_paper.pdf
- Authors: Shi, Kexin, Liu, Hanwen, Song, Zeyang, Liu, Yang, Zhang, Jieyuan, Wang, Shuai, Wu, Jibin, Zhang, Malu, Yang, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0399 - Temporal Interaction in Spiking Transformers with Multi-Delay Mixer]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Abstract

Spiking Neural Networks (SNNs) have gained significant attention due to their event-driven
computational paradigm, making them promising for neuromorphic computing. In recent years, the
integration of SNNs and Transformer architectures has made remarkable progress in various tasks.
However, existing spiking self-attention mechanisms predominantly focus on spatial information while
neglecting explicit temporal modeling, leading to suboptimal performance. In this paper, we
introduce the Temporal Interaction Coefficient (TIC) to analyze temporal dependency patterns in
these spatial-only attention mechanisms, revealing their limited temporal interactions and
restricted pattern diversity. To overcome this issue, we propose the Multi-Delay Mixer (MD-Mixer),
drawing inspiration from time delay mechanisms in the nervous system. Specifically, MD-Mixer
introduces multiple temporal delays to perform effective time mixing and facilitate temporally
enriched spatial attention. In addition, it can be integrated seamlessly into existing Spiking
Transformers as a drop-in replacement while maintaining computational efficiency. Extensive
evaluations on static and neuromorphic benchmarks demonstrate that MD-Mixer substantially improves
the performance of Spiking Transformers, outperforming existing state-of-the-art (SOTA) methods.
This work establishes MD-Mixer as an effective and general solution for temporal modeling in
event-driven architectures.

