---
doc_type: short
full_text: sources/1893 - Gaze Target Estimation Anywhere with Concepts.md
---

# 1893. Gaze Target Estimation Anywhere with Concepts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gaze Target Estimation Anywhere with Concepts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_Gaze_Target_Estimation_Anywhere_with_Concepts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_Gaze_Target_Estimation_Anywhere_with_Concepts_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating human gaze targets from images in-the-wild is an important and formidable task. Existing
approaches primarily employ brittle, multi-stage pipelines that require explicit inputs, like head
bounding boxes and human pose, in order to identify the subject of gaze analysis. As a result,
detection errors can cascade and lead to failure. Moreover, these prior works lack the flexibility
of specifying the gaze analysis task via natural language prompting, an approach which has been
shown to have significant benefits in convenience and scalability for other image analysis tasks. To
overcome these limitations, we introduce the Promptable Gaze Target Estimation (PGE) task, a new
end-to-end, concept-driven paradigm for gaze analysis. PGE conditions gaze prediction on flexible
user text or visual prompts (e.g., "the boy in the red shirt" or "person in point [0.52, 0.48]") to
identify a specific subject for gaze analysis. This approach integrates subject localization with
gaze estimation, and eliminates the rigid dependency on intermediate analysis stages. We develop a
scalable data engine to generate Gaze-Co (Gaze Estimation with Concepts), a dataset and benchmark of
120K high-quality, prompt-annotated image pairs. We also propose GazeAnywhere, the first model
designed for PGE. GazeAnywhere uses a transformer-based detector to fuse features from frozen
encoders and simultaneously solves subject localization, in/out-of-frame presence, and gaze target
heatmap estimation. GazeAnywhere achieves state-of-the-art performance on multiple PGE benchmarks,
setting a strong baseline for this new problem even on a difficult out-of-domain, real-world
clinical dataset. GazeAnywhere is open-sourced in github.com/IrohXu/GazeAnywhere.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/egocentric-vision|Egocentric Vision]]

## Source note

- [[sources/1893 - Gaze Target Estimation Anywhere with Concepts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Xu, Yang, Houze, Gunda, Vipin, Zhou, Zhongyi, Xu, Tianyu, Kowdle, Adarsh, Kim, Inki, Rehg, James M.

