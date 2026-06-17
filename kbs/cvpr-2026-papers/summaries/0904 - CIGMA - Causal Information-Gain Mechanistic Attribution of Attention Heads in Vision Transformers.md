---
doc_type: short
full_text: sources/0904 - CIGMA - Causal Information-Gain Mechanistic Attribution of Attention Heads in Vision Transformers.md
---

# 0904. CIGMA: Causal Information-Gain Mechanistic Attribution of Attention Heads in Vision Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** CIGMA: Causal Information-Gain Mechanistic Attribution of Attention Heads in Vision Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Maliha_CIGMA_Causal_Information-Gain_Mechanistic_Attribution_of_Attention_Heads_in_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Maliha_CIGMA_Causal_Information-Gain_Mechanistic_Attribution_of_Attention_Heads_in_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers often rely on spurious background correlations rather than foreground object
features. While prior model pruning approaches focus solely on improving accuracy, they lack
interpretability and fail to verify whether predictions are actually made by focusing on the main
foreground object, providing no causal validation of which components drive spurious behavior. We
introduce Causal Information Gain Mechanistic Attribution (CIGMA), a general framework for
explaining the internal computation of Vision Transformers. CIGMA provides a mechanistic,
information theoretic explanation by quantifying the importance of each attention head and
determining whether it supports the main object or routes spurious background cues. It ranks
attention heads by measuring object versus context reliance with Jensen Shannon based information
gain computed from the model's full predictive distributions after two complementary edits, removing
the object region and removing the surrounding context, which reveals a spurious subnet that carries
background signals and a complementary set of evidence aligned heads. Evaluated on CIFAR-10,
CIFAR-100, and Tiny-ImageNet across three VLM architectures (InternVL2-26B, LLaVA-1.6,
LLaVA-1.5-13B), CIGMA improves accuracy by 7.6 to 24.8 percentage points over unmodified models
while reducing background reliance by 79.5% to 88.1%, substantially outperforming all baselines,
demonstrating that causal head-level interventions enable more effective spurious correlation
mitigation than token pruning or retraining approaches.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0904 - CIGMA - Causal Information-Gain Mechanistic Attribution of Attention Heads in Vision Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Maliha, Maisha, Hougen, Dean F.

