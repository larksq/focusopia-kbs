---
doc_type: short
full_text: sources/2652 - Fourier Angle Alignment for Oriented Object Detection in Remote Sensing.md
---

# 2652. Fourier Angle Alignment for Oriented Object Detection in Remote Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fourier Angle Alignment for Oriented Object Detection in Remote Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_Fourier_Angle_Alignment_for_Oriented_Object_Detection_in_Remote_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_Fourier_Angle_Alignment_for_Oriented_Object_Detection_in_Remote_Sensing_CVPR_2026_paper.pdf

## Abstract-backed summary

In remote sensing rotated object detection, mainstream methods suffer from two bottlenecks,
directional incoherence at detector neck and task conflict at detecting head. Ulitising fourier
rotation equivariance, we introduce Fourier Angle Alignment, which analyses angle information
through frequency spectrum and aligns the main direction to a certain orientation. Then we propose
two plug and play modules : FAAFusion and FAA Head. FAAFusion works at the detector neck, aligning
the main direction of higher-level features to the lower-level features and then fusing them. FAA
Head serves as a new detection head, which pre-aligns RoI features to a canonical angle and adds
them to the original features before classification and regression. Experiments on DOTA-v1.0,
DOTA-v1.5 and HRSC2016 show that our method can greatly improve previous work. Particularly, our
method achieves new state-of-the-art results of 78.72% mAP on DOTA-v1.0 and 72.28% mAP on DOTA-v1.5
datasets with single scale training and testing, validating the efficacy of our approach in remote
sensing object detection. The code will be public upon acceptance.

## Key concepts

- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/remote-sensing-object-detection|Remote Sensing Object Detection]]

## Source note

- [[sources/2652 - Fourier Angle Alignment for Oriented Object Detection in Remote Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Changyu, Chen, Linwei, Gu, Lin, Fu, Ying

