---
doc_type: short
full_text: sources/1030 - Similarity-as-Evidence - Calibrating Overconfident VLMs for Interpretable and Label-Efficient Medical Active Learning.md
---

# 1030. Similarity-as-Evidence: Calibrating Overconfident VLMs for Interpretable and Label-Efficient Medical Active Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Similarity-as-Evidence: Calibrating Overconfident VLMs for Interpretable and Label-Efficient Medical Active Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_Similarity-as-Evidence_Calibrating_Overconfident_VLMs_for_Interpretable_and_Label-Efficient_Medical_Active_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_Similarity-as-Evidence_Calibrating_Overconfident_VLMs_for_Interpretable_and_Label-Efficient_Medical_Active_CVPR_2026_paper.pdf

## Abstract-backed summary

Active Learning (AL) reduces annotation costs in medical imaging by selecting only the most
informative samples for labeling, but suffers from cold-start when labeled data are scarce.
Vision-Language Models (VLMs) address the cold-start problem via zero-shot predictions, yet their
temperature-scaled softmax outputs treat text-image similarities as deterministic scores while
ignoring inherent uncertainty, leading to overconfidence. This overconfidence misleads sample
selection, wasting annotation budgets on uninformative cases. To overcome these limitations, the
Similarity-as-Evidence (SaE) framework calibrates text-image similarities by introducing a
Similarity Evidence Head (SEH), which reinterprets the similarity vector as evidence and
parameterizes a Dirichlet distribution over labels. In contrast to a standard softmax that enforces
confident predictions even under weak signals, the Dirichlet formulation explicitly quantifies lack
of evidence (vacuity) and conflicting evidence (dissonance), thereby mitigating overconfidence
caused by rigid softmax normalization. Building on this, SaE employs a dual-factor acquisition
strategy: high-vacuity samples (e.g., rare diseases) are prioritized in early rounds to ensure
coverage, while high-dissonance samples (e.g., ambiguous diagnoses) are prioritized later to refine
boundaries, providing clinically interpretable selection rationales. Experiments on ten public
medical imaging datasets with a 20% label budget show that SaE attains state-of-the-art
macro-averaged accuracy of 82.57%. On the representative BTMRI dataset, SaE also achieves superior
calibration, with a negative log-likelihood (NLL) of 0.425.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1030 - Similarity-as-Evidence - Calibrating Overconfident VLMs for Interpretable and Label-Efficient Medical Active Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Zhuofan, Lin, Zishan, Lin, Jinliang, Qi, Jie, Hong, Shaohua, Li, Shuo

