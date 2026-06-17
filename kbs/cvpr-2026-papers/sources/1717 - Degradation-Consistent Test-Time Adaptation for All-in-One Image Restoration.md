---
doc_type: source
venue: CVPR 2026
paper_index: 1717
---

# 1717. Degradation-Consistent Test-Time Adaptation for All-in-One Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Degradation-Consistent_Test-Time_Adaptation_for_All-in-One_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Degradation-Consistent_Test-Time_Adaptation_for_All-in-One_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Tang, Ni, Nie, Shenghao, Luo, Xiaotong, Xie, Yuan, Qu, Yanyun
- Local PDF: not downloaded

## Linked summary

- [[summaries/1717 - Degradation-Consistent Test-Time Adaptation for All-in-One Image Restoration]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

All-in-one image restoration (AiOIR) methods have made remarkable progress in handling diverse
degradations. However, their performance often deteriorates when the test distribution deviates from
the training distribution. Exploring test-time adaptation for AiOIR is therefore crucial. To adapt a
pre-trained AiOIR model to unseen degradation distributions without access to source data or
retraining, two key challenges must be addressed: designing reliable pseudo-supervision and
stabilizing adaptation. Observing that multiple degraded versions of the same scene should map to a
consistent clean image, we propose Degradation-Consistent Test-Time Adaptation (DCTTA). DCTTA
comprises three core components: (1) test-time redegradation generation, which leverages a
diffusion-based generator to construct pseudo degraded-clean pairs for distribution alignment; (2)
degradation-guided image restoration, which enforces domain adaptation via self-supervised
consistency loss; and (3) test-time important parameter selection, which selectively updates
degradation-sensitive parameters to ensure stable adaptation while preserving pre-trained knowledge.
Extensive experiments across multiple tasks and challenging domain shifts demonstrate that DCTTA
consistently outperforms state-of-the-art AiOIR baselines, achieving up to +4.57 dB PSNR improvement
on the Rain100H dataset.

