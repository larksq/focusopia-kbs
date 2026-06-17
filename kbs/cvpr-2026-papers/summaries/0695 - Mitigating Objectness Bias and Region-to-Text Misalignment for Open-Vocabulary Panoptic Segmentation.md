---
doc_type: short
full_text: sources/0695 - Mitigating Objectness Bias and Region-to-Text Misalignment for Open-Vocabulary Panoptic Segmentation.md
---

# 0695. Mitigating Objectness Bias and Region-to-Text Misalignment for Open-Vocabulary Panoptic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mitigating Objectness Bias and Region-to-Text Misalignment for Open-Vocabulary Panoptic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kormushev_Mitigating_Objectness_Bias_and_Region-to-Text_Misalignment_for_Open-Vocabulary_Panoptic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kormushev_Mitigating_Objectness_Bias_and_Region-to-Text_Misalignment_for_Open-Vocabulary_Panoptic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary panoptic segmentation remains hindered by two coupled issues: (i) mask selection
bias, where objectness heads trained on closed vocabularies suppress masks of categories not
observed in training, and (ii) limited regional understanding in vision-language models such as
CLIP, which were optimized for global image classification rather than localized segmentation. We
introduce OVRCOAT, a simple, modular framework that tackles both. First, a CLIP-conditioned
objectness adjustment (COAT) updates background/foreground probabilities, preserving high-quality
masks for out-of-vocabulary objects. Second, an open-vocabulary mask-to-text refinement (OVR)
strengthens CLIP's region-level alignment to improve classification of both seen and unseen classes
with markedly lower memory cost than prior fine-tuning schemes. The two components combine to
jointly improve objectness estimation and mask recognition, yielding consistent panoptic gains.
Despite its simplicity, OVRCOAT sets a new state of the art on ADE20K (+5.5% PQ) and delivers clear
gains on Mapillary Vistas and Cityscapes (+7.1% and +3% PQ, respectively). The code is available
here.

## Key concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0695 - Mitigating Objectness Bias and Region-to-Text Misalignment for Open-Vocabulary Panoptic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kormushev, Nikolay, Šarić, Josip, Kristan, Matej

