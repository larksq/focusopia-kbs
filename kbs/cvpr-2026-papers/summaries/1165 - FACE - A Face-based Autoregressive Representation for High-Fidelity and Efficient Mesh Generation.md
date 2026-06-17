---
doc_type: short
full_text: sources/1165 - FACE - A Face-based Autoregressive Representation for High-Fidelity and Efficient Mesh Generation.md
---

# 1165. FACE: A Face-based Autoregressive Representation for High-Fidelity and Efficient Mesh Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FACE: A Face-based Autoregressive Representation for High-Fidelity and Efficient Mesh Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FACE_A_Face-based_Autoregressive_Representation_for_High-Fidelity_and_Efficient_Mesh_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FACE_A_Face-based_Autoregressive_Representation_for_High-Fidelity_and_Efficient_Mesh_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive models for 3D mesh generation suffer from a fundamental limitation: they flatten
meshes into long vertex-coordinate sequences. This results in prohibitive computational costs,
hindering the efficient synthesis of high-fidelity geometry. We argue this bottleneck stems from
operating at the wrong semantic level. We introduce FACE, a novel Autoregressive Autoencoder (ARAE)
framework that reconceptualizes the task by generating meshes at the face level. Our
one-face-one-token strategy treats each triangle face, the fundamental building block of a mesh, as
a single, unified token. This simple yet powerful design reduces the sequence length by a factor of
nine, leading to an unprecedented compression ratio of 0.11, halving the previous state-of-the-art.
This dramatic efficiency gain does not compromise quality; by pairing our face-level decoder with a
powerful VecSet encoder, FACE achieves state-of-the-art reconstruction quality on standard
benchmarks. The versatility of the learned latent space is further demonstrated by training a latent
diffusion model that achieves high-fidelity, single-image-to-mesh generation. FACE provides a
simple, scalable, and powerful paradigm that lowers the barrier to high-quality structured 3D
content creation.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1165 - FACE - A Face-based Autoregressive Representation for High-Fidelity and Efficient Mesh Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Hanxiao, Guo, Yuan-Chen, Liu, Ying-Tian, Zou, Zi-Xin, Zhang, Biao, Quan, Weize, Liang, Ding, Cao, Yan-Pei, Yan, Dong-Ming

