---
doc_type: short
full_text: sources/1701 - Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation.md
---

# 1701. Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Structure-Aware_Representation_Distillation_for_Tiny-Dense_Object_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Structure-Aware_Representation_Distillation_for_Tiny-Dense_Object_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1701 - Structure-Aware Representation Distillation for Tiny-Dense Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xuesong, Xu, Anke, Cao, Wenbo, Ientilucci, Emmett

