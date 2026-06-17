---
doc_type: source
venue: CVPR 2026
paper_index: 1200
---

# 1200. Hierarchical Codec Diffusion for Video-to-Speech Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Hierarchical_Codec_Diffusion_for_Video-to-Speech_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Hierarchical_Codec_Diffusion_for_Video-to-Speech_Generation_CVPR_2026_paper.pdf
- Authors: Ye, Jiaxin, Cong, Gaoxiang, Wang, Chenhui, Wen, Xin-Cheng, Li, Zhaoyang, Cao, Boyuan, Shan, Hongming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1200 - Hierarchical Codec Diffusion for Video-to-Speech Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Video-to-Speech (VTS) generation aims to synthesize speech from a silent video without auditory
signals, and holds substantial promise for applications such as film dubbing and voice restoration
for individuals with aphonia. However, existing VTS methods disregard the hierarchical nature of
speech, which spans coarse speaker-aware semantics to fine-grained prosodic details. This oversight
hinders direct alignment between visual and speech features at specific hierarchical levels during
property matching. In this paper, leveraging the hierarchical structure of Residual Vector
Quantization (RVQ)-based codec, we propose HiCoDiT, a novel Hierarchical Codec Diffusion Transformer
that exploits the inherent hierarchy of discrete speech tokens to achieve strong audio-visual
alignment. Specifically, since lower-level tokens encode coarse speaker-aware semantics and
higher-level tokens capture fine-grained prosody, HiCoDiT employs low-level and high-level blocks to
generate tokens at different levels. The low-level blocks condition on lip-synchronized motion and
facial identity to capture speaker-aware content, while the high-level blocks use facial expression
to modulate prosodic dynamics. Finally, to enable more effective coarse-to-fine conditioning, we
propose a dual-scale adaptive instance layer normalization that jointly captures global vocal style
through channel-wise normalisation and local prosody dynamics through temporal-wise normalization.
Extensive experiments demonstrate that HiCoDiT outperforms baselines in fidelity and expressiveness,
highlighting the potential of discrete modelling for VTS. The code and speech demo are both
available at https://github.com/Jiaxin-Ye/HiCoDiT.

