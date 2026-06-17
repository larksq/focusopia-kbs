---
doc_type: source
venue: CVPR 2026
paper_index: 2571
---

# 2571. A Closer Look at Cross-Domain Few-Shot Object Detection: Fine-Tuning Matters and Parallel Decoder Helps

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_A_Closer_Look_at_Cross-Domain_Few-Shot_Object_Detection_Fine-Tuning_Matters_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_A_Closer_Look_at_Cross-Domain_Few-Shot_Object_Detection_Fine-Tuning_Matters_CVPR_2026_paper.pdf
- Authors: Yu, Xuanlong, Sha, Youyang, Liu, Longfei, Shen, Xi, Yang, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/2571 - A Closer Look at Cross-Domain Few-Shot Object Detection - Fine-Tuning Matters and Parallel Decoder Helps]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/object-detection|Object Detection]]

## Abstract

Few-shot object detection (FSOD) is challenging due to unstable optimization and limited
generalization arising from the scarcity of training samples. To address these issues, we propose a
hybrid ensemble decoder that enhances generalization during fine-tuning. Inspired by ensemble
learning, the decoder comprises a shared hierarchical layer followed by multiple parallel decoder
branches, where each branch employs denoising queries either inherited from the shared layer or
newly initialized to encourage prediction diversity. This design fully exploits pretrained weights
without introducing additional parameters, and the resulting diverse predictions can be effectively
ensembled to improve generalization. We further leverage a unified progressive fine-tuning framework
with a plateau-aware learning rate schedule, which stabilizes optimization and achieves strong
few-shot adaptation without complex data augmentations or extensive hyperparameter tuning. Extensive
experiments on CD-FSOD, ODinW-13, and RF100-VL validate the effectiveness of our approach. Notably,
on RF100-VL, which includes 100 datasets across diverse domains, our method achieves an average
performance of 41.9 in the 10-shot setting, significantly outperforming the recent approach SAM3,
which obtains 35.7. We further construct a mixed-domain test set from CD-FSOD to evaluate robustness
to out-of-distribution (OOD) samples, showing that our proposed modules lead to clear improvement
gains. These results highlight the effectiveness, generalization, and robustness of the proposed
method. Code is available at: https://github.com/Intellindust-AI-Lab/FT-FSOD.

