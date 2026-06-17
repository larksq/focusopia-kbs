---
doc_type: short
full_text: sources/1712 - Understanding and Enforcing Weight Disentanglement in Task Arithmetic.md
---

# 1712. Understanding and Enforcing Weight Disentanglement in Task Arithmetic

**Source type:** CVPR 2026 accepted paper
**Paper title:** Understanding and Enforcing Weight Disentanglement in Task Arithmetic
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Understanding_and_Enforcing_Weight_Disentanglement_in_Task_Arithmetic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Understanding_and_Enforcing_Weight_Disentanglement_in_Task_Arithmetic_CVPR_2026_paper.pdf

## Abstract-backed summary

Task arithmetic provides an efficient, training-free way to edit pre-trained models, yet lacks a
fundamental theoretical explanation for its success. The existing concept of "weight
disentanglement" describes the ideal outcome of non-interfering task composition but does not reveal
its underlying cause. Crucially, what intrinsic properties of the pre-trained model (\theta_0) or
the task vectors (\tau_t) enable this disentanglement remains underexplored. In this paper, we
introduce Task-Feature Specialization (TFS), a model's ability to allocate distinct internal
features to different tasks, as the fundamental principle. We first prove that TFS is a sufficient
condition for weight disentanglement. More importantly, we find that TFS also gives rise to an
observable geometric consequence: weight vector orthogonality. This positions TFS as the common
cause for both the desired functional outcome (disentanglement) and a measurable geometric property
(orthogonality). This relationship provides the key insight for our method: since the abstract TFS
property is intractable to enforce directly, we can instead promote weight disentanglement by
shaping its concrete geometric consequence, orthogonality. Therefore, we propose OrthoReg, a simple
and effective regularization method that actively enforces an internal orthogonal structure on
weight updates (\Delta W) that constitute \tau_t during fine-tuning. And we theoretically prove that
OrthoReg promotes disentanglement. Extensive experiments demonstrate that OrthoReg consistently and
significantly enhances the performance of various task arithmetic methods.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/1712 - Understanding and Enforcing Weight Disentanglement in Task Arithmetic]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Shangge, Yin, Yuehan, Wang, Lei, Fan, Qi, Shi, Yinghuan, Li, Wenbin, Gao, Yang, Tao, Dacheng

