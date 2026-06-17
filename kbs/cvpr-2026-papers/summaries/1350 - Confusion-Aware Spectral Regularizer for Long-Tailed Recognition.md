---
doc_type: short
full_text: sources/1350 - Confusion-Aware Spectral Regularizer for Long-Tailed Recognition.md
---

# 1350. Confusion-Aware Spectral Regularizer for Long-Tailed Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Confusion-Aware Spectral Regularizer for Long-Tailed Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Confusion-Aware_Spectral_Regularizer_for_Long-Tailed_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Confusion-Aware_Spectral_Regularizer_for_Long-Tailed_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-tailed image classification remains a long-standing challenge, as real-world data typically
follow highly imbalanced distributions where a few head classes dominate and many tail classes
contain only limited samples. This imbalance biases feature learning toward head categories and
leads to significant degradation on rare classes. Although recent studies have proposed re-sampling,
re-weighting, and decoupled learning strategies, the improvement on the most underrepresented
classes still remains marginal compared with overall accuracy. In this work, we present a
confusion-centric perspective for long-tailed recognition that explicitly focuses on worst-class
generalization. We first establish a new theoretical framework of class-specific error analysis,
which shows that the worst-class error can be tightly upper-bounded by the spectral norm of the
frequency-weighted confusion matrix and a model-dependent complexity term. Guided by this insight,
we propose the Confusion-Aware Spectral Regularizer (CAR) that minimizes the spectral norm of the
confusion matrix during training to reduce inter-class confusion and enhance tail-class
generalization. To enable stable and efficient optimization, CAR integrates a Differentiable
Confusion Matrix Surrogate and an EMA-based Confusion Estimator to maintain smooth and low-variance
estimates across mini-batches. Extensive experiments across multiple long-tailed benchmarks
demonstrates that CAR substantially improves both worst-class accuracy and overall performance. When
combined with ConCutMix augmentation, CAR consistently surpasses exisiting state-of-the-art
long-tailed learning methods under both the training-from-scratch setting (by 2.37% 4.83%) and the
fine-tuning-from-pretrained setting (by 2.42% 4.17%) across ImageNet-LT, CIFAR100-LT, and
iNaturalist datasets.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/1350 - Confusion-Aware Spectral Regularizer for Long-Tailed Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Ziquan, Jin, Gaojie, Zhu, Hanruo, Lu, Si-Yuan, Zhang, Yunxiao, Fu, Zeyu, Mu, Ronghui, Zhang, Guoqiang, Sun, Zhao, Xia, Yuhang, Shang, Jiaxing, Li, Xiang, Liu, Lu, Huang, Tianjin

