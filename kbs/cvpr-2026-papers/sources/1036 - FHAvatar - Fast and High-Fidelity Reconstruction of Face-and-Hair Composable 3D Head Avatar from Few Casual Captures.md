---
doc_type: source
venue: CVPR 2026
paper_index: 1036
---

# 1036. FHAvatar: Fast and High-Fidelity Reconstruction of Face-and-Hair Composable 3D Head Avatar from Few Casual Captures

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_FHAvatar_Fast_and_High-Fidelity_Reconstruction_of_Face-and-Hair_Composable_3D_Head_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_FHAvatar_Fast_and_High-Fidelity_Reconstruction_of_Face-and-Hair_Composable_3D_Head_CVPR_2026_paper.pdf
- Authors: Sun, Yujie, Cai, Zhuoqiang, Niu, Chaoyue, Chen, Jianchuan, Chen, Zhiwen, Lv, Chengfei, Wu, Fan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1036 - FHAvatar - Fast and High-Fidelity Reconstruction of Face-and-Hair Composable 3D Head Avatar from Few Casual Captures]]

## Concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]

## Abstract

We present FHAvatar, a novel framework for reconstructing 3D Gaussian avatars with composable face
and hair components from an arbitrary number of views. Unlike previous approaches that couple facial
and hair representations within a unified modeling process, we explicitly decouple two components in
texture space by representing the face with planar Gaussians and the hair with strand-based
Gaussians. To overcome the limitations of existing methods that rely on dense multi-view captures or
costly per-identity optimization, we propose an aggregated transformer backbone to learn
geometry-aware cross-view priors and head-hair structural coherence from multi-view datasets,
enabling effective and efficient feature extraction and fusion from few casual captures. Extensive
quantitative and qualitative experiments demonstrate that FHAvatar achieves state-of-the-art
reconstruction quality from only a few observations of new identities within minutes, while
supporting real-time animation, convenient hairstyle transfer, and stylized editing, broadening the
accessibility and applicability of digital avatar creation.

