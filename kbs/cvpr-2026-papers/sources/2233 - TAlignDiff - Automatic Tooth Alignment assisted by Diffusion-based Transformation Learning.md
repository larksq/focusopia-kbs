---
doc_type: source
venue: CVPR 2026
paper_index: 2233
---

# 2233. TAlignDiff: Automatic Tooth Alignment assisted by Diffusion-based Transformation Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_TAlignDiff_Automatic_Tooth_Alignment_assisted_by_Diffusion-based_Transformation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_TAlignDiff_Automatic_Tooth_Alignment_assisted_by_Diffusion-based_Transformation_Learning_CVPR_2026_paper.pdf
- Authors: Liu, Yunbi, Tang, Enqi, Li, Shiyu, Shuai, Hui, Ma, Lei, Li, Juncheng, Yu, Kuai, Lou, Shu, Pan, Yongchu, Liu, Qingshan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2233 - TAlignDiff - Automatic Tooth Alignment assisted by Diffusion-based Transformation Learning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Orthodontic treatment hinges on tooth alignment, which significantly affects occlusal function,
facial aesthetics, and patients' quality of life. Current deep learning approaches often predict
transformation matrices for the misaligned tooth point cloud via point-to-point geometric
constraints to achieve tooth alignment, ignoring the clinically specific distributions exhibited in
these matrices. To address this, we introduce a new automatic tooth alignment method named
TAlignDiff, which is assisted by diffusion-based transformation learning. TAlignDiff comprises two
main components: a primary point cloud-based regression network (PRN) and a diffusion-based
transformation matrix denoising module (DTMD). Geometry-constrained losses supervise PRN learning
for point cloud-level alignment. DTMD, as an auxiliary module, learns the latent distribution of
matrices from clinical data. We integrate point cloud-based transformation regression and
diffusion-based transformation modeling into a unified framework, allowing bidirectional feedback
between geometric constraints and diffusion refinement. We validate our method on a challenge
dataset from clinical practice and an extra orthodontic dataset. Its efficacy was confirmed through
effective ablation studies and comparative analyses, highlighting its potential for application in
orthodontic treatment.

