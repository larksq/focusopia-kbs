---
doc_type: short
full_text: sources/0941 - SegMoTE - Token-Level Mixture of Experts for Medical Image Segmentation.md
---

# 0941. SegMoTE: Token-Level Mixture of Experts for Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SegMoTE: Token-Level Mixture of Experts for Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_SegMoTE_Token-Level_Mixture_of_Experts_for_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_SegMoTE_Token-Level_Mixture_of_Experts_for_Medical_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical image segmentation is vital for clinical diagnosis and quantitative analysis, yet remains
challenging due to the heterogeneity of imaging modalities and the high cost of pixel-level
annotations. Although general interactive segmentation models like SAM have achieved remarkable
progress, their transfer to medical imaging still faces two key bottlenecks: (i) the lack of
adaptive mechanisms for modality- and anatomy-specific tasks, which limits generalization in
out-of-distribution medical scenarios; and (ii) current medical adaptation methods fine-tune on
large, heterogeneous datasets without selection, leading to noisy supervision, higher cost, and
negative transfer. To address these issues, we propose SegMoTE, an efficient and adaptive framework
for medical image segmentation. SegMoTE preserves SAM's original prompt interface, efficient
inference, and zero-shot generalization while introducing only a small number of learnable
parameters to dynamically adapt across modalities and tasks. In addition, we design a progressive
prompt tokenization mechanism that enables fully automatic segmentation, significantly reducing
annotation dependence. Trained on MedSeg-HQ, a curated dataset less than 1% of existing large-scale
datasets, SegMoTE achieves SOTA performance across diverse imaging modalities and anatomical tasks.
It represents the first efficient, robust, and scalable adaptation of general segmentation models to
the medical domain under extremely low annotation cost, advancing the practical deployment of
foundation vision models in clinical applications.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0941 - SegMoTE - Token-Level Mixture of Experts for Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Yujie, Li, Jingwen, Ju, Sibo, Su, Yanzhou, Yao, He, Liu, Yisong, Zhu, Min, Cheng, Junlong

