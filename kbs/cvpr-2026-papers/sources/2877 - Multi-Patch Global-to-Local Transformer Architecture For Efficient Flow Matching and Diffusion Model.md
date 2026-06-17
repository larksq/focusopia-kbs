---
doc_type: source
venue: CVPR 2026
paper_index: 2877
---

# 2877. Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dao_Multi-Patch_Global-to-Local_Transformer_Architecture_For_Efficient_Flow_Matching_and_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dao_Multi-Patch_Global-to-Local_Transformer_Architecture_For_Efficient_Flow_Matching_and_Diffusion_CVPR_2026_paper.pdf
- Authors: Dao, Quan, Metaxas, Dimitris
- Local PDF: not downloaded

## Linked summary

- [[summaries/2877 - Multi-Patch Global-to-Local Transformer Architecture For Efficient Flow Matching and Diffusion Model]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Abstract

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

