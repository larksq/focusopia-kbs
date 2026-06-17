---
doc_type: short
full_text: sources/2247 - NoOVD - Novel Category Discovery and Embedding for Open-Vocabulary Object Detection.md
---

# 2247. NoOVD: Novel Category Discovery and Embedding for Open-Vocabulary Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** NoOVD: Novel Category Discovery and Embedding for Open-Vocabulary Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_NoOVD_Novel_Category_Discovery_and_Embedding_for_Open-Vocabulary_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_NoOVD_Novel_Category_Discovery_and_Embedding_for_Open-Vocabulary_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the remarkable progress in open-vocabulary object detection (OVD), a significant gap remains
between the training and testing phases. During training, the RPN and RoI heads often misclassify
unlabeled novel-category objects as background, causing some proposals to be prematurely filtered
out by the RPN while others are further misclassified by the RoI head. During testing, these
proposals again receive low scores and are removed in post-processing, leading to a significant drop
in recall and ultimately weakening novel-category detection performance.To address these issues, we
propose a novel training framework--NoOVD--which innovatively integrates a self-distillation
mechanism grounded in the knowledge of frozen vision-language models (VLMs).Specifically, we design
K-FPN, which leverages the pretrained knowledge of VLMs to guide the model in discovering
novel-category objects and facilitates knowledge distillation--without requiring additional
data--thus preventing forced alignment of novel objects with background.Additionally, we introduce
R-RPN, which adjusts the confidence scores of proposals during inference to improve the recall of
novel-category objects.Cross-dataset evaluations on OV-LVIS, OV-COCO, and Objects365 demonstrate
that our approach consistently achieves superior performance across multiple metrics.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2247 - NoOVD - Novel Category Discovery and Embedding for Open-Vocabulary Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yupeng, Han, Ruize, Chen, Zhiwei, Feng, Wei, Wan, Liang

