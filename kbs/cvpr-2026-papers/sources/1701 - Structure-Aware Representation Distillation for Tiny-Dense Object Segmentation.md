---
doc_type: source
venue: CVPR 2026
paper_index: 1701
---

# 1701. Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Structure-Aware_Representation_Distillation_for_Tiny-Dense_Object_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Structure-Aware_Representation_Distillation_for_Tiny-Dense_Object_Segmentation_CVPR_2026_paper.pdf
- Authors: Liu, Xuesong, Xu, Anke, Cao, Wenbo, Ientilucci, Emmett
- Local PDF: not downloaded

## Linked summary

- [[summaries/1701 - Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Dense scenes containing numerous tiny objects pose a fundamental challenge for segmentation models,
where small localization errors can significantly degrade downstream measurements. We present
Structure-Aware Representation Distillation (SARD), a teacher-compatible framework that transfers
structural knowledge from a large teacher to a compact student via feature-space alignment rather
than mask imitation. SARD builds a structure-importance map by integrating boundary salience,
geometric complexity, and local feature variation, and uses it to guide a unified representation
loss that combines feature consistency with distribution alignment. This encourages the student to
allocate capacity to geometrically informative regions while preserving global context. Experiments
on Cityscapes, ADE20K, and a challenging rock fragmentation benchmark (RockFrag) show that SARD
consistently improves both mIoU and boundary IoU over strong distillation baselines; on RockFrag,
SARD improves a Swin-T student over CWD by +4.3 mIoU and +6.7 bIoU. A ResNet-50 student distilled
from a Swin-L teacher achieves up to 7.7 times parameter reduction and 9 times higher throughput
than the teacher, with no additional inference overhead beyond the student network, demonstrating
that structure-aware representation distillation is effective and efficient for tiny-dense
segmentation. Code is available at: https://github.com/liuuuuuuxuesong/SARD.

