---
doc_type: short
full_text: sources/0453 - EMAD - Evidence-Centric Grounded Multimodal Diagnosis for Alzheimer's Disease.md
---

# 0453. EMAD: Evidence-Centric Grounded Multimodal Diagnosis for Alzheimer's Disease

**Source type:** CVPR 2026 accepted paper
**Paper title:** EMAD: Evidence-Centric Grounded Multimodal Diagnosis for Alzheimer's Disease
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_EMAD_Evidence-Centric_Grounded_Multimodal_Diagnosis_for_Alzheimers_Disease_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_EMAD_Evidence-Centric_Grounded_Multimodal_Diagnosis_for_Alzheimers_Disease_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep learning models for medical image analysis often act as "black boxes," seldom aligning with
clinical guidelines or explicitly linking decisions to supporting evidence. This is especially
critical in Alzheimer's disease (AD), where predictions should be grounded in both anatomical and
clinical findings. We present EMAD, a vision-language framework that generates structured AD
diagnostic reports with each claim explicitly grounded in multimodal evidence. EMAD uses a
hierarchical Sentence-Evidence-Anatomy (SEA) Grounding mechanism: (i) sentence-to-evidence grounding
links generated sentences to clinical evidence phrases, and (ii) evidence-to-anatomy grounding
localizes corresponding structures on 3D brain MRI. To reduce dense annotation requirements, we
propose GTX-Distill, which transfers grounding behavior from a teacher trained with limited
supervision to a student operating on model-generated reports. We further introduce Executable-Rule
GRPO, a reinforcement fine-tuning scheme with verifiable rewards that enforces clinical consistency,
protocol adherence, and reasoning-diagnosis coherence. On the AD-MultiSense dataset, EMAD achieves
state-of-the-art diagnostic accuracy and produces more transparent, anatomically faithful reports
than existing methods; we will release code and grounding annotations to support future research in
trustworthy medical vision-language models.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0453 - EMAD - Evidence-Centric Grounded Multimodal Diagnosis for Alzheimer's Disease]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Qiuhui, Yao, Xuancheng, Zhou, Zhenglei, Hu, Xinyue, Hong, Yi

