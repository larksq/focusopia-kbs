---
doc_type: short
full_text: sources/1179 - MedMO - Grounding and Understanding Multimodal Large Language Model for Medical Images.md
---

# 1179. MedMO: Grounding and Understanding Multimodal Large Language Model for Medical Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** MedMO: Grounding and Understanding Multimodal Large Language Model for Medical Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deria_MedMO_Grounding_and_Understanding_Multimodal_Large_Language_Model_for_Medical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deria_MedMO_Grounding_and_Understanding_Multimodal_Large_Language_Model_for_Medical_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have rapidly advanced, yet their adoption in medicine
remains limited by gaps in domain coverage, modality alignment, and grounded reasoning. In this
work, we introduce MedMO, a medical foundation model built upon a generalized MLLM architecture and
trained exclusively on large-scale, domain-specific data. MedMO follows a multi-stage training
recipe: (i) cross-modal pretraining to align heterogeneous visual encoders with a medical language
backbone; (ii) instruction tuning on multi-task supervision that spans captioning, VQA, report
generation, retrieval, and grounded disease localization with bounding boxes; and (iii)
reinforcement learning with verifiable rewards that combine factuality checks with a box-level GIoU
reward to strengthen spatial grounding and reasoning in complex clinical scenarios. MedMO
consistently outperforms strong open-source medical MLLMs across multiple modalities and tasks. On
VQA benchmarks, MedMO achieves an average accuracy improvement of +21.3% over the baseline and
performs within 0.6% of the SOTA Fleming-VL. For text-based QA, it attains +7.9% over the baseline
and +15.6% over Fleming-VL. In medical report generation, MedMO delivers significant gains in both
semantic and clinical accuracy. Moreover, it exhibits strong grounding capability, achieving an IoU
improvement of +40.4 over the baseline and +37.0% over Fleming-VL, underscoring its robust spatial
reasoning and localization performance. Evaluations across radiology, ophthalmology, pathology, and
emergency care confirm MedMO's broad cross-modality generalization and reliable spatial reasoning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1179 - MedMO - Grounding and Understanding Multimodal Large Language Model for Medical Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deria, Ankan, Kumar, Komal, Dukre, Adinath Madhavrao, Segal, Eran, Khan, Salman, Razzak, Imran

