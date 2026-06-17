---
doc_type: short
full_text: sources/3631 - SDTrack - A Baseline for Event-based Tracking via Spiking Neural Networks.md
---

# 3631. SDTrack: A Baseline for Event-based Tracking via Spiking Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** SDTrack: A Baseline for Event-based Tracking via Spiking Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shan_SDTrack_A_Baseline_for_Event-based_Tracking_via_Spiking_Neural_Networks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shan_SDTrack_A_Baseline_for_Event-based_Tracking_via_Spiking_Neural_Networks_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras provide superior temporal resolution, dynamic range, energy efficiency, and pixel
bandwidth. Spiking Neural Networks (SNNs) naturally complement event data through discrete spike
signals, making them ideal for event-based tracking. However, current approaches combining
Artificial Neural Networks (ANNs) and SNNs suffer from suboptimal architectures that compromise
energy efficiency and limit tracking performance. To address these limitations, we propose the first
Transformer-based Spike-Driven Tracking (SDTrack) pipeline. It incorporates a novel event frame
aggregation method called Global Trajectory Prompt (GTP) and a Transformer-based tracker. The GTP
method effectively captures global trajectory information and aggregates it with event streams into
event frames to enhance spatiotemporal representation. The Transformer-based tracker comprises a
fully spike-driven SNN backbone and a simple tracking head. The SDTrack pipeline operates end-to-end
without data augmentation or post-processing. Extensive experiments demonstrate that our
SDTrack-Tiny pipeline achieves competitive accuracy with only 19.61M parameters and 8.16mJ energy
consumption, while our Base version achieves state-of-the-art accuracy across three datasets. Our
work establishes a solid foundation for future neuromorphic vision research.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3631 - SDTrack - A Baseline for Event-based Tracking via Spiking Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shan, Yimeng, Ren, Zhenbang, Wu, Haodi, Wei, Wenjie, Zhu, Rui-Jie, Wang, Shuai, Zhang, Dehao, Xiao, Yichen, Zhang, Jieyuan, Shi, Kexin, Wang, Jingzhinan, Eshraghian, Jason K., Qu, Haicheng, Zhang, Malu

