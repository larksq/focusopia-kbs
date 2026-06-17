---
doc_type: short
full_text: sources/0005 - Spk2VidNet - A Hierarchical Recurrent Architecture for High-Fidelity Video Reconstruction from Long Spike-Camera Streams.md
---

# 0005. Spk2VidNet: A Hierarchical Recurrent Architecture for High-Fidelity Video Reconstruction from Long Spike-Camera Streams

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spk2VidNet: A Hierarchical Recurrent Architecture for High-Fidelity Video Reconstruction from Long Spike-Camera Streams
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Spk2VidNet_A_Hierarchical_Recurrent_Architecture_for_High-Fidelity_Video_Reconstruction_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Spk2VidNet_A_Hierarchical_Recurrent_Architecture_for_High-Fidelity_Video_Reconstruction_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Spike camera is a neuromorphic vision sensor with ultra-high temporal resolution, capable of
capturing fast-moving scenes by firing a stream of binary spikes. However, its relatively low
spatial resolution limits the acquisition of fine-grained visual details, motivating research on
spike camera super resolution (SCSR). Existing SCSR methods typically operate on fixed-length spike
sequences, where the accessible information is restricted to a local temporal neighborhood.
Moreover, spike fluctuations hinder reliable intensity extraction. Both factors affect the
performance of SCSR. To address these issues, we propose a hierarchical recurrent network named
Spk2VidNet to reconstruct high-fidelity high resolution image sequences from low resolution spike
data. To mitigate fluctuations, Spk2VidNet progressively exploits temporal correlations within spike
stream to enhance feature representation by hierarchically enlarging temporal receptive fields.
Within the recurrent block, we introduce an alignment module that leverages the motion consistency
among multiple frames to jointly estimate and mutually refine inter-frame motions, achieving more
accurate temporal alignment. In addition, we develop a fusion module to adaptively integrate
neighboring aligned features based on multi-scale similarity for robust feature aggregation. We
further propose a segment-wise training with state transfer strategy to efficiently model long-term
dependencies with limited GPU memory. Experiments on synthetic and real-captured spike data
demonstrate that Spk2VidNet achieves state-of-the-art performance.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/0005 - Spk2VidNet - A Hierarchical Recurrent Architecture for High-Fidelity Video Reconstruction from Long Spike-Camera Streams]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuanlin, Xiong, Ruiqin, Xie, Jiyu, Zhu, Zhenkun, Yu, Zhaofei, Fan, Xiaopeng, Huang, Tiejun

