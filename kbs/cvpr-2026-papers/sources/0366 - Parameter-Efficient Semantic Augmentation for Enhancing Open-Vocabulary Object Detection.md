---
doc_type: source
venue: CVPR 2026
paper_index: 366
---

# 0366. Parameter-Efficient Semantic Augmentation for Enhancing Open-Vocabulary Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_Parameter-Efficient_Semantic_Augmentation_for_Enhancing_Open-Vocabulary_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_Parameter-Efficient_Semantic_Augmentation_for_Enhancing_Open-Vocabulary_Object_Detection_CVPR_2026_paper.pdf
- Authors: Cao, Weihao, Wang, Runqi, Duan, Xiaoyue, Zhang, Jinchao, Yang, Ang, Jing, Liping
- Local PDF: not downloaded

## Linked summary

- [[summaries/0366 - Parameter-Efficient Semantic Augmentation for Enhancing Open-Vocabulary Object Detection]]

## Concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Open-vocabulary object detection (OVOD) enables models to detect any object category, including
unseen ones. Benefiting from large-scale pre-training, existing OVOD methods achieve strong
detection performance on general scenarios (e.g., OV-COCO) but suffer severe performance drops when
transferred to downstream tasks with substantial domain shifts. This degradation stems from the
scarcity and weak semantics of category labels in domain-specific task, as well as the inability of
existing models to capture auxiliary semantics beyond coarse-grained category label. To address
these issues, we propose HSA-DINO, a parameter-efficient semantic augmentation framework for
enhancing open-vocabulary object detection. Specifically, we propose a multi-scale prompt bank that
leverages image feature pyramids to capture hierarchical semantics and select domain-specific local
semantic prompts, progressively enriching textual representations from coarse to fine-grained
levels. Furthermore, we introduce a semantic-aware router that dynamically selects the appropriate
semantic augmentation strategy during inference, thereby preventing parameter updates from degrading
the generalization ability of the pre-trained OVOD model. We evaluate HSA-DINO on OV-COCO, several
vertical domain datasets, and modified benchmark settings. The results show that HSA-DINO performs
favorably against previous state-of-the-art methods, achieving a superior trade-off between domain
adaptability and open-vocabulary generalization.

