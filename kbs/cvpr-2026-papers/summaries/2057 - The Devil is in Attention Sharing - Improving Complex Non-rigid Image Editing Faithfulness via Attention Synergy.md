---
doc_type: short
full_text: sources/2057 - The Devil is in Attention Sharing - Improving Complex Non-rigid Image Editing Faithfulness via Attention Synergy.md
---

# 2057. The Devil is in Attention Sharing: Improving Complex Non-rigid Image Editing Faithfulness via Attention Synergy

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Devil is in Attention Sharing: Improving Complex Non-rigid Image Editing Faithfulness via Attention Synergy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_The_Devil_is_in_Attention_Sharing_Improving_Complex_Non-rigid_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_The_Devil_is_in_Attention_Sharing_Improving_Complex_Non-rigid_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Training-free image editing with large diffusion models has become practical, yet faithfully
performing complex non-rigid edits (e.g., pose or shape changes) remains highly challenging. We
identify a key underlying cause: attention collapse in existing attention sharing mechanisms, where
either positional embeddings or semantic features dominate visual content retrieval, leading to
over-editing or under-editing.To address this issue, we introduce SynPS, a method that
Synergistically leveragesPositional embeddings and Semantic information for faithful non-rigid image
editing. We first propose an editing measurement that quantifies the required editing magnitude at
each denoising step. Based on this measurement, we design an attention synergy pipeline that
dynamically modulates the influence of positional embeddings, enabling SynPS to balance semantic
modifications and fidelity preservation.By adaptively integrating positional and semantic cues,
SynPS effectively avoids both over- and under-editing. Extensive experiments on public and newly
curated benchmarks demonstrate the superior performance and faithfulness of our approach. Our code
will be publicly released.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2057 - The Devil is in Attention Sharing - Improving Complex Non-rigid Image Editing Faithfulness via Attention Synergy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zhuo, Wei, Fanyue, Xu, Runze, Li, Jingjing, Duan, Lixin, Yao, Angela, Li, Wen

