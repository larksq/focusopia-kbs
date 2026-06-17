---
doc_type: short
full_text: sources/1631 - Learning from Synthetic Data via Provenance-Based Input Gradient Guidance.md
---

# 1631. Learning from Synthetic Data via Provenance-Based Input Gradient Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning from Synthetic Data via Provenance-Based Input Gradient Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nagano_Learning_from_Synthetic_Data_via_Provenance-Based_Input_Gradient_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nagano_Learning_from_Synthetic_Data_via_Provenance-Based_Input_Gradient_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning methods using synthetic data have attracted attention as an effective approach for
increasing the diversity of training data while reducing collection costs, thereby improving the
robustness of model discrimination. However, many existing methods improve robustness only
indirectly through the diversification of training samples and do not explicitly teach the model
which regions in the input space truly contribute to discrimination; consequently, the model may
learn spurious correlations caused by synthesis biases and artifacts. Motivated by this limitation,
this paper proposes a learning framework that uses provenance information obtained during the
training data synthesis process, indicating whether each region in the input space originates from
the target object, as an auxiliary supervisory signal to promote the acquisition of representations
focused on target regions. Specifically, input gradients are decomposed based on information about
target and non-target regions during synthesis, and input gradient guidance is introduced to
suppress gradients over non-target regions. This suppresses the model's reliance on non-target
regions and directly promotes the learning of discriminative representations for target regions.
Experiments demonstrate the effectiveness and generality of the proposed method across multiple
tasks and modalities, including weakly supervised object localization, spatio-temporal action
localization, and image classification.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/digital-image-forensics|Digital Image Forensics]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]

## Source note

- [[sources/1631 - Learning from Synthetic Data via Provenance-Based Input Gradient Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nagano, Koshiro, Fujii, Ryo, Hachiuma, Ryo, Sato, Fumiaki, Sekii, Taiki, Saito, Hideo

