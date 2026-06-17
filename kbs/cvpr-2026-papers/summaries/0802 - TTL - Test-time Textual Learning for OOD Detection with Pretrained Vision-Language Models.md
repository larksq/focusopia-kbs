---
doc_type: short
full_text: sources/0802 - TTL - Test-time Textual Learning for OOD Detection with Pretrained Vision-Language Models.md
---

# 0802. TTL: Test-time Textual Learning for OOD Detection with Pretrained Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** TTL: Test-time Textual Learning for OOD Detection with Pretrained Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_TTL_Test-time_Textual_Learning_for_OOD_Detection_with_Pretrained_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_TTL_Test-time_Textual_Learning_for_OOD_Detection_with_Pretrained_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) such as CLIP exhibit strong Out-of-distribution (OOD) detection
capabilities by aligning visual and textual representations. Recent CLIP-based test-time adaptation
methods further improve detection performance by incorporating external OOD labels. However, such
labels are finite and fixed, while the real OOD semantic space is inherently open-ended.
Consequently, fixed labels fail to represent the diverse and evolving OOD semantics encountered in
test streams.To address this limitation, we introduce Test-time Textual Learning (TTL), a framework
that dynamically learns OOD textual semantics from unlabeled test streams, without relying on
external OOD labels.TTL updates learnable prompts using pseudo-labeled test samples to capture
emerging OOD knowledge. To suppress noise introduced by pseudo-labels, we introduce an OOD knowledge
purification strategy that selects reliable OOD samples for adaptation while suppressing noise. In
addition, TTL maintains an OOD Textual Knowledge Bank that stores high-quality textual features,
providing stable score calibration across batches. Extensive experiments on two standard benchmarks
with nine OOD datasets demonstrate that TTL consistently achieves state-of-the-art performance,
highlighting the value of textual adaptation for robust test-time OOD detection. Our code is
available at https://github.com/figec/TTL.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0802 - TTL - Test-time Textual Learning for OOD Detection with Pretrained Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Jinlun, Liao, Jiang, Lai, Runhe, Lu, Xinhua, Zhuang, Jiaxin, Gan, Zhiyong, Wang, Ruixuan

