---
doc_type: source
venue: CVPR 2026
paper_index: 3896
---

# 3896. From Weights to Concepts: Data-Free Interpretability of CLIP via Singular Vector Decomposition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gentile_From_Weights_to_Concepts_Data-Free_Interpretability_of_CLIP_via_Singular_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gentile_From_Weights_to_Concepts_Data-Free_Interpretability_of_CLIP_via_Singular_CVPR_2026_paper.pdf
- Authors: Gentile, Francesco, Dall'Asen, Nicola, Tonini, Francesco, Mancini, Massimiliano, Vaquero, Lorenzo, Ricci, Elisa
- Local PDF: not downloaded

## Linked summary

- [[summaries/3896 - From Weights to Concepts - Data-Free Interpretability of CLIP via Singular Vector Decomposition]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

As vision-language models are deployed at scale, understanding their internal mechanisms becomes
increasingly critical. Existing interpretability methods predominantly rely on activations, making
them dataset-dependent, vulnerable to data bias, and often restricted to coarse head-level
explanations. We introduce SITH (Semantic Inspection of Transformer Heads), a fully data-free,
training-free framework that directly analyzes CLIP's vision transformer in weight space. For each
attention head, we decompose its value-output matrix into singular vectors and interpret each one
via COMP (Coherent Orthogonal Matching Pursuit), a new algorithm that explains them as sparse,
semantically coherent combinations of human-interpretable concepts. We show that SITH yields
coherent, faithful intra-head explanations, validated through reconstruction fidelity and
interpretability experiments. This allows us to use SITH for precise, interpretable weight-space
model edits that amplify or suppress specific concepts, improving downstream performance without
retraining. Furthermore, we use SITH to study model adaptation, showing how fine-tuning primarily
reweights a stable semantic basis rather than learning entirely new features.

