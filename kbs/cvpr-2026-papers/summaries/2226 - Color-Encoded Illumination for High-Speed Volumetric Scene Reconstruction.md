---
doc_type: short
full_text: sources/2226 - Color-Encoded Illumination for High-Speed Volumetric Scene Reconstruction.md
---

# 2226. Color-Encoded Illumination for High-Speed Volumetric Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Color-Encoded Illumination for High-Speed Volumetric Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Novikov_Color-Encoded_Illumination_for_High-Speed_Volumetric_Scene_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Novikov_Color-Encoded_Illumination_for_High-Speed_Volumetric_Scene_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

The task of capturing and rendering 3D dynamic scenes from 2D images has become increasingly popular
in recent years. However, most conventional cameras are bandwidth-limited to 30-60 FPS, restricting
these methods to static or slowly evolving scenes. While overcoming bandwidth limitations is
difficult in general scenes, recent years have seen a flurry of computational imaging methods that
yield high-speed videos using conventional cameras for specific scenarios (e.g., motion capture and
particle image velocimetry). However, most of these methods require modifications to camera optics
or the addition of mechanically moving components, limiting them to a single-view high-speed
capture. Consequently, these cannot be readily used to capture a 3D representation of rapid scene
motion. In this paper, we propose a novel method to capture and reconstruct a volumetric
representation of a high-speed scene using only unaugmented low-speed cameras. Instead of modifying
the hardware or optics of each individual camera, we encode high-speed scene dynamics by
illuminating the scene with a rapid, sequential color sequence. This results in simultaneous
multi-view capture of the scene, in which high-speed temporal information is encoded in the images'
color. To construct a high-speed volumetric representation of the dynamic scene, we develop a novel
dynamic Gaussian Splatting-based approach that decodes the temporal information from the images. We
evaluate our approach on simulated scenes and real-world experiments using a multi-camera imaging
setup, showing first-of-a-kind high-speed volumetric scene reconstructions.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2226 - Color-Encoded Illumination for High-Speed Volumetric Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Novikov, David, Vaknin, Eilon, Tumanyan, Narek, Sheinin, Mark

