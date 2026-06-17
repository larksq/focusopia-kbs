---
doc_type: short
full_text: sources/3017 - Featurising Pixels from Dynamic 3D Scenes with Linear In-Context Learners.md
---

# 3017. Featurising Pixels from Dynamic 3D Scenes with Linear In-Context Learners

**Source type:** CVPR 2026 accepted paper
**Paper title:** Featurising Pixels from Dynamic 3D Scenes with Linear In-Context Learners
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Araslanov_Featurising_Pixels_from_Dynamic_3D_Scenes_with_Linear_In-Context_Learners_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Araslanov_Featurising_Pixels_from_Dynamic_3D_Scenes_with_Linear_In-Context_Learners_CVPR_2026_paper.pdf

## Abstract-backed summary

One of the most exciting applications of vision models involve pixel-level reasoning. Despite the
abundance of vision foundation models, we still lack representations that effectively embed
spatio-temporal properties of visual scenes at the pixel level. Existing frameworks either train on
image-based pretext tasks, which do not account for dynamic elements, or on video sequences for
action-level reasoning, which does not scale to dense pixel-level prediction. We present a framework
that learns pixel-accurate feature descriptors from videos, LILA. The core element of our training
framework is linear in-context learning. LILA leverages spatio-temporal cue maps--depth and
motion--estimated with off-the-shelf networks. Despite the noisy nature of those cues, LILA trains
effectively on uncurated video datasets, embedding semantic and geometric properties in a temporally
consistent manner. We demonstrate compelling empirical benefits of the learned representation across
a diverse suite of vision tasks: video object segmentation, surface normal estimation and semantic
segmentation.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3017 - Featurising Pixels from Dynamic 3D Scenes with Linear In-Context Learners]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Araslanov, Nikita, Sundermeyer, Martin, Matsuki, Hidenobu, Tan, David Joseph, Tombari, Federico

