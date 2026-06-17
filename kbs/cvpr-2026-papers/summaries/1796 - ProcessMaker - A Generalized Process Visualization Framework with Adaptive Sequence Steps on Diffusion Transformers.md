---
doc_type: short
full_text: sources/1796 - ProcessMaker - A Generalized Process Visualization Framework with Adaptive Sequence Steps on Diffusion Transformers.md
---

# 1796. ProcessMaker: A Generalized Process Visualization Framework with Adaptive Sequence Steps on Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** ProcessMaker: A Generalized Process Visualization Framework with Adaptive Sequence Steps on Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_ProcessMaker_A_Generalized_Process_Visualization_Framework_with_Adaptive_Sequence_Steps_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_ProcessMaker_A_Generalized_Process_Visualization_Framework_with_Adaptive_Sequence_Steps_CVPR_2026_paper.pdf

## Abstract-backed summary

Procedural sequence generation aims to create intermediate images through multi-step processes,
which is applied in industrial design, educational tutorial, and book illustration. However,
existing methods often focus on a specific domain or initialize several expert networks for
different domains, which face three challenges. First, the poor generalization to unseen domains.
Second, the parameter redundancy due to multiple expert networks.Third, the difficulty in adaptively
determining the number of generation steps for different processes.To address these challenges, we
propose ProcessMaker, a novel framework that harnesses the inherent generalization capabilities in
Diffusion Transformers (DiTs) for procedural sequence generation. Concretely, we introduce three key
innovations: (1) Self-supervised Representation Alignment to explore the generalized ability for
unseen processes. (2) Sparse Masks for different domains without additional expert networks. (3) A
sliding window strategy, which dynamically accommodates the generation steps based on the process
complexity. Extensive experiments validate that our ProcessMaker achieves procedural sequence
generation with generalization ability and adaptive steps, while using only 7.3% trainable
parameters compared with the state-of-the-art method.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1796 - ProcessMaker - A Generalized Process Visualization Framework with Adaptive Sequence Steps on Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Mengling, You, Sisi, Li, Yaning, Bao, Bing-Kun

