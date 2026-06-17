---
doc_type: short
full_text: sources/0067 - ReGenHOI - Unifying Reconstruction and Generation for 3D Human-Object Interaction Understanding.md
---

# 0067. ReGenHOI: Unifying Reconstruction and Generation for 3D Human-Object Interaction Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReGenHOI: Unifying Reconstruction and Generation for 3D Human-Object Interaction Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_ReGenHOI_Unifying_Reconstruction_and_Generation_for_3D_Human-Object_Interaction_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_ReGenHOI_Unifying_Reconstruction_and_Generation_for_3D_Human-Object_Interaction_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding 3D human-object interaction (HOI) involves two highly-related abilities:
reconstruction, which perceives observed geometry, and generation, which imagines plausible future
interactions. However, most existing methods treat these abilities as separate tasks, limiting their
capacity to capture the unified nature of human spatial reasoning. To address this, we propose a
unified framework that bridges reconstruction and generation through a shared semantic-geometric
reasoning space. Specifically, a 3D Contact Reasoning mechanism enables direct reasoning in 3D
space, jointly modeling geometric structure and semantic relationships, while a Reasoning Trace
Refinement module iteratively refines contact predictions by integrating geometric and semantic
cues. The framework builds a unified latent representation via explicit reasoning on human-object
contact regions. To further enhance realism and physical plausibility when generating the outputs of
reconstruction and generation, we modify and adapt the Gravity-Field Based Diffusion Bridge to
refine fine-grained contact geometry and ensure smooth, physically consistent human-object
engagement. Extensive experiments demonstrate that our unified framework significantly improves both
reconstruction accuracy and generative interaction quality, establishing a cohesive and
interpretable paradigm for 3D HOI understanding. The code will be released at
https://github.com/xumiao66/ReGenHOI.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/0067 - ReGenHOI - Unifying Reconstruction and Generation for 3D Human-Object Interaction Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Miao, Zhu, Xiangyu, Wang, Zidu, Liang, Xusheng, Li, Bao, Wu, Jinlin, Zang, Zelin, Lei, Zhen

