---
doc_type: short
full_text: sources/2864 - LATA - Laplacian-Assisted Transductive Adaptation for Conformal Uncertainty in Medical VLMs.md
---

# 2864. LATA: Laplacian-Assisted Transductive Adaptation for Conformal Uncertainty in Medical VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** LATA: Laplacian-Assisted Transductive Adaptation for Conformal Uncertainty in Medical VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bozorgtabar_LATA_Laplacian-Assisted_Transductive_Adaptation_for_Conformal_Uncertainty_in_Medical_VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bozorgtabar_LATA_Laplacian-Assisted_Transductive_Adaptation_for_Conformal_Uncertainty_in_Medical_VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical vision-language models (VLMs) are strong zero-shot recognizers for medical imaging, but
their reliability under domain shift hinges on calibrated uncertainty with guarantees. Split
conformal prediction (SCP) offers finite-sample coverage, yet prediction sets often become large
(low efficiency) and class-wise coverage unbalanced--high class-conditioned coverage gap (CCV),
especially in few-shot, imbalanced regimes; moreover, naively adapting to calibration labels breaks
exchangeability and voids guarantees. We propose LATA (Laplacian-Assisted Transductive Adaptation),
a training- and label-free refinement that operates on the joint calibration and test pool by
smoothing zero-shot probabilities over an image-image kNN graph using a small number of CCCP
mean-field updates, preserving SCP validity via a deterministic transform. We further introduce a
failure-aware conformal score that plugs into the vision-language uncertainty (ViLU) framework,
providing instance-level difficulty and label plausibility to improve prediction set efficiency and
class-wise balance at fixed coverage. LATA is black-box (no VLM updates), compute-light (windowed
transduction, no backprop), and includes an optional prior knob that can run strictly label-free or,
if desired, in a label-informed variant using calibration marginals once. Across three medical VLMs
and nine downstream tasks, LATA consistently reduces set size and CCV while matching or tightening
target coverage, outperforming prior transductive baselines and narrowing the gap to label-using
methods, while using far less compute. Comprehensive ablations and qualitative analyses show that
LATA sharpens zero-shot predictions without compromising exchangeability.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2864 - LATA - Laplacian-Assisted Transductive Adaptation for Conformal Uncertainty in Medical VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bozorgtabar, Behzad, Mahapatra, Dwarikanath, Roy, Sudipta, Naseer, Muzammal, Razzak, Imran, Ge, Zongyuan

