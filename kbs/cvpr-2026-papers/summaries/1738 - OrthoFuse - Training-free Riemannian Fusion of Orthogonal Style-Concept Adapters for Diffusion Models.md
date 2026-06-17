---
doc_type: short
full_text: sources/1738 - OrthoFuse - Training-free Riemannian Fusion of Orthogonal Style-Concept Adapters for Diffusion Models.md
---

# 1738. OrthoFuse: Training-free Riemannian Fusion of Orthogonal Style-Concept Adapters for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** OrthoFuse: Training-free Riemannian Fusion of Orthogonal Style-Concept Adapters for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Aliev_OrthoFuse_Training-free_Riemannian_Fusion_of_Orthogonal_Style-Concept_Adapters_for_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Aliev_OrthoFuse_Training-free_Riemannian_Fusion_of_Orthogonal_Style-Concept_Adapters_for_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

In a rapidly growing field of model training there is a constant practical interest in
parameter-efficient fine-tuning and various techniques that use a small amount of training data to
adapt the model to a narrow task. However, there is an open question: how to combine several
adapters tuned for different tasks into one which is able to yield adequate results on both tasks?
Specifically, merging subject and style adapters for generative models remains unresolved. In this
paper we seek to show that in the case of orthogonal fine-tuning (OFT), we can use structured
orthogonal parametrization and its geometric properties to get the formulas for training-free
adapter merging. In particular, we derive the structure of the manifold formed by the recently
proposed Group-and-Shuffle (GS) orthogonal matrices, and obtain efficient formulas for the geodesics
approximation between two points. Additionally, we propose a spectra restoration transform that
restores spectral properties of the merged adapter for higher-quality fusion. We conduct experiments
in subject-driven generation tasks showing that our technique to merge two GS orthogonal matrices is
capable to unite concept and style features of different adapters. To the best of our knowledge,
this is the first training-free method for merging multiplicative orthogonal adapters. Code is
available via the link: https://github.com/ControlGenAI/OrthoFuse.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]

## Source note

- [[sources/1738 - OrthoFuse - Training-free Riemannian Fusion of Orthogonal Style-Concept Adapters for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Aliev, Ali, Garifullin, Kamil, Yudin, Nikolay, Soboleva, Vera, Molozhavenko, Alexander, Oseledets, Ivan, Alanov, Aibek, Rakhuba, Maxim

