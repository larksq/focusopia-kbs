---
doc_type: short
full_text: sources/2877 - Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model.md
---

# 2877. Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dao_Multi-Patch_Global-to-Local_Transformer_Architecture_For_Efficient_Flow_Matching_and_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dao_Multi-Patch_Global-to-Local_Transformer_Architecture_For_Efficient_Flow_Matching_and_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Transformer architectures, particularly Diffusion Transformers (DiTs), have become widely used in
diffusion and flow-matching models due to their strong performance compared to convolutional UNets.
However, the isotropic design of DiTs processes the same number of patchified tokens in every block,
leading to relatively heavy computation during training process. In this work, we introduce a
multi-patch transformer design in which early blocks operate on larger patches to capture coarse
global context, while later blocks use smaller patches to refine local details. This hierarchical
design could reduces computational cost by up to 50% in GFLOPs while achieving good generative
performance. In addition, we also propose improved designs for time and class embeddings that
accelerate training convergence. Extensive experiments on the ImageNet dataset demonstrate the
effectiveness of our architectural choices.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/2877 - Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dao, Quan, Metaxas, Dimitris

