---
doc_type: short
full_text: sources/0825 - MixerCSeg - An Efficient Mixer Architecture for Crack Segmentation via Decoupled Mamba Attention.md
---

# 0825. MixerCSeg: An Efficient Mixer Architecture for Crack Segmentation via Decoupled Mamba Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** MixerCSeg: An Efficient Mixer Architecture for Crack Segmentation via Decoupled Mamba Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_MixerCSeg_An_Efficient_Mixer_Architecture_for_Crack_Segmentation_via_Decoupled_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_MixerCSeg_An_Efficient_Mixer_Architecture_for_Crack_Segmentation_via_Decoupled_CVPR_2026_paper.pdf

## Abstract-backed summary

Feature encoders play a key role in pixel-level crack segmentation by shaping the representation of
fine textures and thin structures. Existing CNN-, Transformer-, and Mamba-based models each capture
only part of the required spatial or structural information, leaving clear gaps in modeling complex
crack patterns. To address this, we present MixerCSeg, a mixer architecture designed like a
coordinated team of specialists, where CNN-like pathways focus on local textures, Transformer-style
paths capture global dependencies, and Mamba-inspired flows model sequential context within a single
encoder. At the core of MixerCSeg is the TransMixer, which explores Mamba's latent attention
behavior while establishing dedicated pathways that naturally express both locality and global
awareness. To further enhance structural fidelity, we introduce a spatial block processing strategy
and a Direction-guided Edge Gated Convolution (DEGConv) that strengthens edge sensitivity under
irregular crack geometries with minimal computational overhead. A Spatial Refinement Multi-Level
Fusion (SRF) module is then employed to refine multi-scale details without increasing complexity.
Extensive experiments on multiple crack segmentation benchmarks show that MixerCSeg achieves
state-of-the-art performance with only 2.05 GFLOPs and 2.54 M parameters, demonstrating both
efficiency and strong representational capability. The code is available at
https://github.com/spiderforest/MixerCSeg.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0825 - MixerCSeg - An Efficient Mixer Architecture for Crack Segmentation via Decoupled Mamba Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Zilong, Ding, Zhengming, Niu, Pei, Sun, Wenhao, Guo, Feng

