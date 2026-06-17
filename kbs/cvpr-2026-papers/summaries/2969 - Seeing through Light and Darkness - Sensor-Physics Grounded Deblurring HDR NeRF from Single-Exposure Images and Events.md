---
doc_type: short
full_text: sources/2969 - Seeing through Light and Darkness - Sensor-Physics Grounded Deblurring HDR NeRF from Single-Exposure Images and Events.md
---

# 2969. Seeing through Light and Darkness: Sensor-Physics Grounded Deblurring HDR NeRF from Single-Exposure Images and Events

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing through Light and Darkness: Sensor-Physics Grounded Deblurring HDR NeRF from Single-Exposure Images and Events
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Seeing_through_Light_and_Darkness_Sensor-Physics_Grounded_Deblurring_HDR_NeRF_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Seeing_through_Light_and_Darkness_Sensor-Physics_Grounded_Deblurring_HDR_NeRF_CVPR_2026_paper.pdf

## Abstract-backed summary

Novel view synthesis from low dynamic range (LDR) blurry images, which are common in the wild,
struggles to recover high dynamic range (HDR) and sharp 3D representations in extreme lighting
conditions. Although existing methods employ event data to address this issue, they ignore the
sensor-physics mismatches between the camera output and physical world radiance, resulting in
suboptimal HDR and deblurring results. To cope with this problem, we propose a unified
sensor-physics grounded NeRF framework for sharp HDR novel view synthesis from single-exposure
blurry LDR images and corresponding events. We employ NeRF to directly represent the actual radiance
of the 3D scene in the HDR domain and model raw HDR scene rays hitting the sensor pixels as in the
physical world. A 2D pixel-wise RGB CRF model is introduced to align the NeRF rendered pixel values
with the sensor-recorded LDR pixel values of the input images. A novel event CRF model is also
designed to bridge the gap between physical scene dynamics and event sensor output. The two models
are jointly optimized with the NeRF network, leveraging the spatial and temporal dynamic information
in events to enhance the sharp HDR 3D representation learning. Experiments on the collected and
public datasets demonstrate that our method achieves state-of-the-art HDR and deblurring novel view
synthesis results with single-exposure blurry LDR images and corresponding events. Our code and
datasets are publicly available at https://github.com/iCVTEAM/See-NeRF.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/2969 - Seeing through Light and Darkness - Sensor-Physics Grounded Deblurring HDR NeRF from Single-Exposure Images and Events]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Yunshan, Zhu, Lin, Bao, Nan, Zhao, Yifan, Li, Jia

