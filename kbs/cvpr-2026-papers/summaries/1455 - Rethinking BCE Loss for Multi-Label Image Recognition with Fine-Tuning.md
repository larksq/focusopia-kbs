---
doc_type: short
full_text: sources/1455 - Rethinking BCE Loss for Multi-Label Image Recognition with Fine-Tuning.md
---

# 1455. Rethinking BCE Loss for Multi-Label Image Recognition with Fine-Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking BCE Loss for Multi-Label Image Recognition with Fine-Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Rethinking_BCE_Loss_for_Multi-Label_Image_Recognition_with_Fine-Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Rethinking_BCE_Loss_for_Multi-Label_Image_Recognition_with_Fine-Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-tuning vision-language models such as CLIP has become the mainstream paradigm for multi-label
image recognition, and prompt tuning is widely adopted due to its lightweight parameter cost and
strong transferability. However, we find that when these methods use Binary Cross-entropy as the
supervision loss, the model's confidence structure becomes systematically distorted, leading to
pronounced miscalibration. Existing calibration techniques, such as temperature scaling or
regularization-based methods, largely fail in multi-label settings because they cannot capture
inherent semantic dependencies between classes, nor can they correct the global structural shifts
introduced during fine-tuning. To address this issue, we propose Class-wise Covariance
Regularization, which aligns the predicted covariance structure of class confidences with the
semantic correlations encoded in pretrained text embeddings. This alignment preserves the geometric
consistency of the class space throughout fine-tuning, resulting in more stable and interpretable
confidence distributions across categories. Experiments on multi-label benchmarks show that CCR
significantly reduces calibration errors while maintaining or even improving recognition
performance.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1455 - Rethinking BCE Loss for Multi-Label Image Recognition with Fine-Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Ao, Jiang, Zhiwei, Cheng, Zifeng, Wang, Cong, Yin, Yafeng, Yang, Shufan, Gu, Qing

