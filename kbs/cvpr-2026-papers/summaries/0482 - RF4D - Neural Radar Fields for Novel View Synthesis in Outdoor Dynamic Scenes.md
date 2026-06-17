---
doc_type: short
full_text: sources/0482 - RF4D - Neural Radar Fields for Novel View Synthesis in Outdoor Dynamic Scenes.md
---

# 0482. RF4D:Neural Radar Fields for Novel View Synthesis in Outdoor Dynamic Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** RF4D:Neural Radar Fields for Novel View Synthesis in Outdoor Dynamic Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RF4DNeural_Radar_Fields_for_Novel_View_Synthesis_in_Outdoor_Dynamic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RF4DNeural_Radar_Fields_for_Novel_View_Synthesis_in_Outdoor_Dynamic_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural fields (NFs) have achieved remarkable success in scene reconstruction and novel view
synthesis. However, existing NF approaches that rely on RGB or LiDAR inputs often struggle under
adverse weather conditions, limiting their robustness in real-world outdoor environments such as
autonomous driving. In contrast, millimeter-wave radar is inherently resilient to environmental
variations, yet its integration with NFs remains largely underexplored. Moreover, outdoor driving
scenes frequently involve dynamic objects, making spatiotemporal modeling crucial for temporally
consistent novel view synthesis. To address these challenges, we present RF4D, a radar-based neural
field framework tailored for novel view synthesis in outdoor dynamic scenes. RF4D explicitly
incorporates temporal information into its representation, enabling more accurate modeling of object
motion. A dedicated scene flow module further predicts temporal offsets between adjacent frames,
enforcing temporal occupancy coherence during dynamic scene reconstruction. Moreover, we propose a
radar-specific power rendering formulation grounded in radar sensing physics, improving both
synthesis accuracy and interpretability. Extensive experiments on public radar datasets demonstrate
that RF4D substantially outperforms existing methods in radar measurement synthesis and occupancy
estimation accuracy, with particularly strong gains in dynamic outdoor environments.

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0482 - RF4D - Neural Radar Fields for Novel View Synthesis in Outdoor Dynamic Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jiarui, Li, Zhihao, Wang, Chong, Wen, Bihan

