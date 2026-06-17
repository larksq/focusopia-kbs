---
doc_type: short
full_text: sources/1594 - ShapeR - Robust Conditional 3D Shape Generation from Casual Captures.md
---

# 1594. ShapeR: Robust Conditional 3D Shape Generation from Casual Captures

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShapeR: Robust Conditional 3D Shape Generation from Casual Captures
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Siddiqui_ShapeR_Robust_Conditional_3D_Shape_Generation_from_Casual_Captures_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Siddiqui_ShapeR_Robust_Conditional_3D_Shape_Generation_from_Casual_Captures_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D shape generation have achieved impressive results, but most existing methods
rely on clean, unoccluded, and well-segmented inputs. Such conditions are rarely met in real-world
scenarios. We present ShapeR, a novel approach for conditional 3D object shape generation from
casually captured sequences. Given a image sequence, we leverage off-the-shelf visual-inertial
SLAM,3D detection algorithms and VLMs to extract for each object, a set of sparse SLAM points, posed
multi-view images, and machine-generated captions. A rectified flow transformer trained to
effectively condition on these modalities then generates high-fidelity metric 3D shapes. To ensure
robustness to the challenges of casually captured data, we employ a range of techniques including
on-the-fly compositional augmentations, a curriculum training scheme spanning object- and
scene-level datasets, and strategies to handle background clutter. Additionally, we introduce a new
evaluation benchmark comprising 178 in the wild objects across 7 real-world scenes with geometry
annotations. Experiments show that ShapeR significantly outperforms existing approaches in this
challenging setting, achieving an improvement of 2.7x in Chamfer distance compared to SoTA.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/slam|SLAM]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/1594 - ShapeR - Robust Conditional 3D Shape Generation from Casual Captures]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Siddiqui, Yawar, Frost, Duncan, Aroudj, Samir, Avetisyan, Armen, Howard-Jenkins, Henry, DeTone, Daniel, Moulon, Pierre, Wu, Qirui, Li, Zhengqin, Straub, Julian, Newcombe, Richard, Engel, Jakob

