---
doc_type: short
full_text: sources/0215 - Rank-Guided Pseudo-Bias Learning for Robust Black-Box Adaptation.md
---

# 0215. Rank-Guided Pseudo-Bias Learning for Robust Black-Box Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rank-Guided Pseudo-Bias Learning for Robust Black-Box Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dwivedi_Rank-Guided_Pseudo-Bias_Learning_for_Robust_Black-Box_Adaptation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dwivedi_Rank-Guided_Pseudo-Bias_Learning_for_Robust_Black-Box_Adaptation_CVPR_2026_paper.pdf

## Abstract-backed summary

Pretrained vision encoders are widely used as frozen, black-box feature extractors, yet they often
inherit spurious correlations that disproportionately harm underrepresented groups. We introduce
PLD-Debias, a fully black-box debiasing framework that requires neither access to backbone
parameters nor demographic annotations. Our method integrates three components: (1) Rank-Regularized
Amplification, a lightweight adapter that exaggerates latent spurious directions; (2) Unsupervised
Pseudo-Bias Induction, which clusters amplified features to infer high-fidelity proxy bias labels;
and (3) Bias-Guided Refinement, combining supervised contrastive alignment with cluster-aware
adaptive margins to purify representations and equalize decision boundaries. We theoretically show
that these components jointly tighten a worst-group risk bound under spurious correlations.
Empirically, PLD-Debias achieves state-of-the-art worst-group accuracy across CelebA, Waterbirds,
and CMNIST, improving performance by 3-5 points over prior black-box methods while maintaining
average accuracy. Remarkably, our pseudo-bias labels align with ground-truth bias annotations at
over 90% fidelity, enabling oracle-level robustness without demographic supervision. Our results
demonstrate that fairness and utility can be achieved through a plug-and-play classifier adapter for
any frozen foundation model.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0215 - Rank-Guided Pseudo-Bias Learning for Robust Black-Box Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dwivedi, Rajeev Ranjan, Dangwal, Anshuman, Kurmi, Vinod K

