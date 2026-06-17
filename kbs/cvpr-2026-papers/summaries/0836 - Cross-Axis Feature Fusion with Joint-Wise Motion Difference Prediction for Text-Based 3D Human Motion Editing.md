---
doc_type: short
full_text: sources/0836 - Cross-Axis Feature Fusion with Joint-Wise Motion Difference Prediction for Text-Based 3D Human Motion Editing.md
---

# 0836. Cross-Axis Feature Fusion with Joint-Wise Motion Difference Prediction for Text-Based 3D Human Motion Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Axis Feature Fusion with Joint-Wise Motion Difference Prediction for Text-Based 3D Human Motion Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Cross-Axis_Feature_Fusion_with_Joint-Wise_Motion_Difference_Prediction_for_Text-Based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Cross-Axis_Feature_Fusion_with_Joint-Wise_Motion_Difference_Prediction_for_Text-Based_CVPR_2026_paper.pdf

## Abstract-backed summary

We address text-based 3D human motion editing, where the goal is to preserve the style and structure
of a source motion while applying edits described in natural language. The release of the MotionFix
dataset has spurred active research into training-based diffusion models that directly generate an
edited motion from a source motion and a text instruction. While previous works have focused
primarily on learning when an edit should occur temporally, our goal is to create a model that
understands not only this temporal aspect but also which specific joints are responsible for the
change. Targeting this, we propose a novel architecture and a complementary auxiliary task to aid
its training. Our architecture consists of two axis-anchored transformers, which extract distinct
features along the joint and time dimensions respectively, and a cross-axis fusion block that
integrates these representations. We further introduce an auxiliary task that trains the
joint-anchored transformer to regress the Soft-DTW distance between source and target joint
rotations. This objective teaches the module to understand which joints to modify and which to
preserve. Through comprehensive experiments on the MotionFix dataset, we demonstrate that our method
significantly improves semantic alignment with both the text instruction and the source motion, as
well as the overall fidelity of the generated motion, achieving state-of-the-art results.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/0836 - Cross-Axis Feature Fusion with Joint-Wise Motion Difference Prediction for Text-Based 3D Human Motion Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Gyojin, Kim, Junmo

