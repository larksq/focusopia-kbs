---
doc_type: short
full_text: sources/0785 - Cleaning the Pool - Progressive Filtering of Unlabeled Pools in Deep Active Learning.md
---

# 0785. Cleaning the Pool: Progressive Filtering of Unlabeled Pools in Deep Active Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cleaning the Pool: Progressive Filtering of Unlabeled Pools in Deep Active Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huseljic_Cleaning_the_Pool_Progressive_Filtering_of_Unlabeled_Pools_in_Deep_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huseljic_Cleaning_the_Pool_Progressive_Filtering_of_Unlabeled_Pools_in_Deep_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing active learning (AL) strategies capture fundamentally different notions of data value,
e.g., uncertainty or representativeness. Consequently, the effectiveness of strategies can vary
substantially across datasets, models, and even AL cycles. Committing to a single strategy risks
suboptimal performance, as no single strategy dominates throughout the entire AL process. We
introduce REFINE, an ensemble AL method that combines multiple strategies without knowing in advance
which will perform best. In each AL cycle, REFINE operates in two stages: (1) Progressive filtering
iteratively refines the unlabeled pool by considering an ensemble of AL strategies, retaining
promising candidates capturing different notions of value. (2) Coverage-based selection then chooses
a final batch from this refined pool, ensuring all previously identified notions of value are
accounted for. Extensive experiments across 6 classification datasets and 3 foundation models show
that REFINE consistently outperforms individual strategies and existing ensemble methods. Notably,
progressive filtering serves as a powerful preprocessing step that improves the performance of any
individual AL strategy applied to the refined pool, which we demonstrate on an audio spectrogram
classification use case. Finally, the ensemble of REFINE can be easily extended with upcoming
state-of-the-art AL strategies.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/0785 - Cleaning the Pool - Progressive Filtering of Unlabeled Pools in Deep Active Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huseljic, Denis, Herde, Marek, Rauch, Lukas, Hahn, Paul, Sick, Bernhard

