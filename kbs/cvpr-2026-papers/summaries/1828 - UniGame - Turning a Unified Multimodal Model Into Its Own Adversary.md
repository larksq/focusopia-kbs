---
doc_type: short
full_text: sources/1828 - UniGame - Turning a Unified Multimodal Model Into Its Own Adversary.md
---

# 1828. UniGame: Turning a Unified Multimodal Model Into Its Own Adversary

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniGame: Turning a Unified Multimodal Model Into Its Own Adversary
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_UniGame_Turning_a_Unified_Multimodal_Model_Into_Its_Own_Adversary_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_UniGame_Turning_a_Unified_Multimodal_Model_Into_Its_Own_Adversary_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified Multimodal Models (UMMs) have shown impressive performance in both understanding and
generation with a single architecture. However, UMMs still exhibit a fundamental inconsistency:
understanding favors compact embeddings, whereas generation favors reconstruction-rich
representations. This structural trade-off produces misaligned decision boundaries, degraded
cross-modal coherence, and heightened vulnerability under distributional and adversarial shifts. In
this paper, we present UniGame, a self-adversarial post-training framework that directly targets the
inconsistencies. By applying a lightweight perturber at the shared token interface, UniGame enables
the generation branch to actively seek and challenge fragile understanding, turning the model itself
into its own adversary. Experiments demonstrate that UniGame significantly improves the consistency
(+4.6%). Moreover, it also achieves substantial improvements in understanding (+3.6%), generation
(+0.02), out-of-distribution and adversarial robustness (+4.8% and +6.2% on NaturalBench and AdVQA).
The framework is architecture-agnostic, introduces <1% additional parameters, and is complementary
to existing post-training methods. These results position adversarial self-play as a general and
effective principle for enhancing the coherence, stability, and unified competence of future
multimodal foundation models.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1828 - UniGame - Turning a Unified Multimodal Model Into Its Own Adversary]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Zhaolong, Lu, Wang, Chen, Hao, Li, Sharon, Wang, Jindong

