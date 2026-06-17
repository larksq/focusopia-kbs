---
doc_type: short
full_text: sources/3942 - RARE - Learn to RAnk and REtrieve for Monocular 3D Object Detection.md
---

# 3942. RARE: Learn to RAnk and REtrieve for Monocular 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RARE: Learn to RAnk and REtrieve for Monocular 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_RARE_Learn_to_RAnk_and_REtrieve_for_Monocular_3D_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_RARE_Learn_to_RAnk_and_REtrieve_for_Monocular_3D_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular 3D object detection from a single RGB image remains challenging due to two fundamental
challenges: the ill-posed nature of 3D localization, where multiple plausible configurations can
correspond to the same 2D observation, and unreliable confidence estimation that fails to reflect
true localization accuracy. Existing methods predict deterministic 3D boxes that often collapse to
implausible mean estimates and rely on absolute confidence scores that are highly sensitive to
localization errors. This paper introduces RARE, a unified framework that addresses both challenges
through learning to rank and retrieve. RARE formulates confidence estimation as a ranking problem,
learning to order detections by their relative quality rather than regressing absolute values. It
provides more robust and stable confidence estimates that are less sensitive to localization
uncertainty. Building on this improved confidence estimator, RARE learns to construct a query set
for each object that predicts multiple diverse and plausible 3D configurations, and retrieves the
top-ranked prediction. It explicitly models the multimodal nature of monocular 3D perception and
produces more plausible localizations. Extensive experiments demonstrate the effectiveness of RARE.
The code is available at https://github.com/HyeonjeongPark37/RARE.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3942 - RARE - Learn to RAnk and REtrieve for Monocular 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Hyeonjeong, Xiong, Peixi, Ruan, Xiaoqian, Jia, Dian, Yu, Pei, Tang, Wei

