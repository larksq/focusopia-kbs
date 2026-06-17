---
doc_type: short
full_text: sources/3024 - RNN as Linear Transformer - A Closer Investigation into Representational Potentials of Visual Mamba Models.md
---

# 3024. RNN as Linear Transformer: A Closer Investigation into Representational Potentials of Visual Mamba Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** RNN as Linear Transformer: A Closer Investigation into Representational Potentials of Visual Mamba Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_RNN_as_Linear_Transformer_A_Closer_Investigation_into_Representational_Potentials_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_RNN_as_Linear_Transformer_A_Closer_Investigation_into_Representational_Potentials_CVPR_2026_paper.pdf

## Abstract-backed summary

Mamba, originally introduced for language modeling, has recently garnered attention as an effective
backbone for vision tasks. However, its underlying mechanism in visual domains remains poorly
understood. In this work, we systematically investigate Mamba's representational properties and make
three primary contributions. First, we theoretically analyze Mamba's relationship to Softmax and
Linear Attention, confirming that it can be viewed as a low-rank approximation of Softmax Attention
and thereby bridging the representational gap between Softmax and Linear forms. Second, we introduce
a novel binary segmentation metric for activation map evaluation, extending qualitative assessments
to a quantitative measure that demonstrates Mamba's capacity to model long-range dependencies.
Third, by leveraging DINO for self-supervised pretraining, we obtain clearer activation maps than
those produced by standard supervised approaches, highlighting Mamba's potential for
interpretability. Notably, our model also achieves a 78.5% linear probing accuracy on ImageNet,
underscoring its strong performance. We hope this work can provide valuable insights for future
investigations of Mamba-based vision architectures.

## Key concepts

- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3024 - RNN as Linear Transformer - A Closer Investigation into Representational Potentials of Visual Mamba Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Timing, Wang, Feng, Wei, Guoyizhe

