---
doc_type: short
full_text: sources/4059 - Can Natural Image Autoencoders Compactly Tokenize fMRI Volumes for Long-Range Dynamics Modeling?.md
---

# 4059. Can Natural Image Autoencoders Compactly Tokenize fMRI Volumes for Long-Range Dynamics Modeling?

**Source type:** CVPR 2026 accepted paper
**Paper title:** Can Natural Image Autoencoders Compactly Tokenize fMRI Volumes for Long-Range Dynamics Modeling?
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Can_Natural_Image_Autoencoders_Compactly_Tokenize_fMRI_Volumes_for_Long-Range_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Can_Natural_Image_Autoencoders_Compactly_Tokenize_fMRI_Volumes_for_Long-Range_CVPR_2026_paper.pdf

## Abstract-backed summary

Modeling long-range spatiotemporal dynamics in functional Magnetic Resonance Imaging (fMRI) remains
a key challenge due to the high dimensionality of the four-dimensional signals. Prior voxel-based
models, although demonstrating excellent performance and interpretation capabilities, are
constrained by prohibitive memory demands and thus can only capture limited temporal windows. To
address this, we propose TABLeT (Two-dimensionally Autoencoded Brain Latent Transformer), a novel
approach that tokenizes fMRI volumes using a pre-trained 2D natural image autoencoder. Each 3D fMRI
volume is compressed into a compact set of continuous tokens, enabling long-sequence modeling with a
simple Transformer encoder with limited VRAM. Across large-scale benchmarks including the UK-Biobank
(UKB), Human Connectome Project (HCP), and ADHD-200 datasets, TABLeT outperforms existing models in
multiple tasks, while demonstrating substantial gains in computational and memory efficiency over
the state-of-the-art voxel-based method given the same input. Furthermore, we develop a
self-supervised masked token modeling approach to pre-train TABLeT, which improves the model's
performance for various downstream tasks. Our findings suggest a promising approach for scalable and
interpretable spatiotemporal modeling of brain activity. Our code is available at
https://github.com/beotborry/TABLeT.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/fmri-decoding|fMRI Decoding]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/4059 - Can Natural Image Autoencoders Compactly Tokenize fMRI Volumes for Long-Range Dynamics Modeling?]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Peter Yongho, Park, Juhyeon, Park, Jungwoo, Choi, Jubin, Seo, Jungwoo, Cha, Jiook, Moon, Taesup

