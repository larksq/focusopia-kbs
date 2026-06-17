---
doc_type: short
full_text: sources/2673 - InsCal - Calibrated Multi-Source Fully Test-Time Prompt Tuning for Object Detection.md
---

# 2673. InsCal: Calibrated Multi-Source Fully Test-Time Prompt Tuning for Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** InsCal: Calibrated Multi-Source Fully Test-Time Prompt Tuning for Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Que_InsCal_Calibrated_Multi-Source_Fully_Test-Time_Prompt_Tuning_for_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Que_InsCal_Calibrated_Multi-Source_Fully_Test-Time_Prompt_Tuning_for_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time prompt tuning (TPT) has emerged as a powerful technique for adapting pre-trained
vision-language models (VLMs) to diverse downstream tasks, including image classification and visual
reasoning. With the rise of text-driven object detectors, we extend TPT to object detection,
unlocking new capabilities for cross-domain adaptation. However, a critical challenge in TPT is the
inherent miscalibration caused by entropy minimization: domain shifts often lead to incorrect
predictions, and enforcing high confidence exacerbates miscalibration, ultimately degrading
performance. To tackle this, we introduce InsCal, a novel framework designed to enhance cross-domain
object detection through three key innovations: (1) extending TPT to a multi-source paradigm,
enabling knowledge aggregation across diverse domains; (2) reducing domain gaps via a novel
text-driven style transfer strategy that aligns features to the source domain without requiring
reference images; and (3) refining the entropy minimization objective with instance-specific
calibration, ensuring robust and well-calibrated adaptation. Our approach not only mitigates
miscalibration but also significantly improves cross-domain object detection performance, setting a
new benchmark for test-time adaptation in VLMs.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2673 - InsCal - Calibrated Multi-Source Fully Test-Time Prompt Tuning for Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Que, Xiaofan, Wang, Dingrong, Liu, Xumin, Yu, Qi

