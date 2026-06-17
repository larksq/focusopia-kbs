---
doc_type: short
full_text: sources/3429 - RISE - Single Static Radar-based Indoor Scene Understanding.md
---

# 3429. RISE: Single Static Radar-based Indoor Scene Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** RISE: Single Static Radar-based Indoor Scene Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_RISE_Single_Static_Radar-based_Indoor_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_RISE_Single_Static_Radar-based_Indoor_Scene_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Robust and privacy-preserving indoor scene understanding remains a fundamental open problem. While
optical sensors such as RGB and LiDAR offer high spatial fidelity, they suffer from severe
occlusions and introduce privacy risks in indoor environments. In contrast, millimeter-wave (mmWave)
radar preserves privacy and penetrates obstacles, but its inherently low spatial resolution makes
reliable geometric reasoning difficult. We introduce RISE, the first benchmark and system for single
static radar indoor scene understanding, jointly targeting layout reconstruction and object
detection. RISE is built upon the key insight that multipath reflections--traditionally treated as
noise--encode rich geometric cues. To exploit this, we propose a Bi-Angular Multipath Enhancement
that explicitly models Angle of Arrival and Angle of Departure to recover secondary (ghost)
reflections and reveal invisible structures. On top of these enhanced observations, a
simulation-to-reality hierarchical diffusion framework transforms fragmented radar responses into
complete layout reconstruction and object detection. Our benchmark contains 50,000 frames collected
across 100 real indoor trajectories, forming the first large-scale dataset dedicated to single
static radar-based indoor scene understanding. Extensive experiments show that RISE reduces the
Chamfer distance by 60% (down to 16 cm) compared to the state of the art in mmWave layout
reconstruction, and delivers the first mmWave-based object detection, achieving 58% IoU. These
results establish RISE as a new foundation for geometry-aware and privacy-preserving indoor scene
understanding using a single static radar. Our website and code are available at
https://rise-cvpr.github.io.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3429 - RISE - Single Static Radar-based Indoor Scene Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Kaichen, Dodds, Laura, Afzal, Sayed Saad, Adib, Fadel

