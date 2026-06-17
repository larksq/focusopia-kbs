---
doc_type: source
venue: CVPR 2026
paper_index: 641
---

# 0641. Consistency Beyond Contrast: Enhancing Open-Vocabulary Object Detection Robustness via Contextual Consistency Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Consistency_Beyond_Contrast_Enhancing_Open-Vocabulary_Object_Detection_Robustness_via_Contextual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Consistency_Beyond_Contrast_Enhancing_Open-Vocabulary_Object_Detection_Robustness_via_Contextual_CVPR_2026_paper.pdf
- Authors: Li, Bozhao, Wu, Shaocong, Shao, Tong, Yang, Senqiao, Shan, Qiben, Tian, Zhuotao, Su, Jingyong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0641 - Consistency Beyond Contrast - Enhancing Open-Vocabulary Object Detection Robustness via Contextual Consistency Learning]]

## Concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Recent advances in open-vocabulary object detection focus primarily on two aspects: scaling up
datasets and leveraging contrastive learning to align language and vision modalities. However, these
approaches often neglect internal consistency within a single modality, particularly when background
or environmental changes occur. This lack of consistency leads to a performance drop because the
model struggles to detect the same object in different scenes, which reveals a robustness gap. To
address this issue, we introduce Contextual Consistency Learning (CCL), a novel framework that
integrates two key strategies: Contextual Bootstrapped Data Generation (CBDG) and Contextual
Consistency Loss (CCLoss). CBDG functions as a data generation mechanism, producing images that
contain the same objects across diverse backgrounds. This is essential because existing datasets
alone do not support our CCL framework. The CCLoss further enforces the invariance of object
features despite environmental changes, thereby improving the model's robustness in different
scenes. These strategies collectively form a unified framework for ensuring contextual consistency
within the same modality. Our method achieves state-of-the-art performance, surpassing previous
approaches by +16.3 AP on OmniLabel and +14.9 AP on D^3. These results demonstrate the importance of
enforcing intra-modal consistency, significantly enhancing model generalization in diverse
environments. Our code is publicly available at: https://github.com/bozhao-li/CCL

