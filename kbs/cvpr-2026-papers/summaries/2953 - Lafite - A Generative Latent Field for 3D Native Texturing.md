---
doc_type: short
full_text: sources/2953 - Lafite - A Generative Latent Field for 3D Native Texturing.md
---

# 2953. Lafite: A Generative Latent Field for 3D Native Texturing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lafite: A Generative Latent Field for 3D Native Texturing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Lafite_A_Generative_Latent_Field_for_3D_Native_Texturing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Lafite_A_Generative_Latent_Field_for_3D_Native_Texturing_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating high-fidelity, seamless textures directly on 3D surfaces, a process we term 3D-native
texturing, is a fundamental open challenge, promising to overcome the limitations of traditional
UV-based and multi-view projection methods. While promising, existing native approaches are
bottlenecked by the lack of a powerful and versatile latent representation, severely limiting the
fidelity of generated results. In this work, we identify this representation gap as the central
roadblock to progress. We introduce Lafite, a framework that resolves this challenge by learning to
generate textures as a 3D generative sparse latent color field. At its core, Lafite leverages a
variational autoencoder (VAE) to encode complex surface appearance into a sparse, structured latent
space and then decoded into a continuous color field. This novel representation achieves
unprecedented fidelity, i.e., yielding a >10 dB PSNR improvement in reconstruction over
state-of-the-art methods, by effectively disentangling texture from mesh topology and UV
parameterizations. Building on this superior representation, a conditional rectified flow model
synthesizes textures with state-of-the-art quality and coherence. Extensive experiments show that
Lafite not only sets a new standard for native texturing but also enables flexible downstream
applications like editing and material synthesis, paving the way for the next generation of 3D
content creation workflows.

## Key concepts

- [[concepts/material-reconstruction|Material Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2953 - Lafite - A Generative Latent Field for 3D Native Texturing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Chia-Hao, Guo, Yuan-Chen, Zou, Zi-Xin, Yuan, Ze, Luo, Guan, Qi, Xiaojuan, Liang, Ding, Cao, Yan-Pei, Zhang, Song-Hai

