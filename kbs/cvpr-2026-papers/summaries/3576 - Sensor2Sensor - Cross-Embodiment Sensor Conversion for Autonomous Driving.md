---
doc_type: short
full_text: sources/3576 - Sensor2Sensor - Cross-Embodiment Sensor Conversion for Autonomous Driving.md
---

# 3576. Sensor2Sensor: Cross-Embodiment Sensor Conversion for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sensor2Sensor: Cross-Embodiment Sensor Conversion for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Sensor2Sensor_Cross-Embodiment_Sensor_Conversion_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Sensor2Sensor_Cross-Embodiment_Sensor_Conversion_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Robust training and validation of Autonomous Driving Systems (ADS) require massive, diverse
datasets. Proprietary data collected by Autonomous Vehicle (AV) fleets, while high-fidelity, are
limited in scale, diversity of sensor configurations, as well as geographic and long-tail-behavioral
coverage. In contrast, in-the-wild data from sources like dashcams offers immense scale and
diversity, capturing critical long-tail scenarios and novel environments. However, this
unstructured, in-the-wild video data is incompatible with ADS expecting structured, multi-modal
sensor inputs for validation and training. To bridge this data gap, we propose Sensor2Sensor, a
novel generative modeling paradigm that translates in-the-wild monocular dashcam videos into a
high-fidelity, multi-modal sensor suite (AV logs) comprising multi-view camera images and LiDAR
point clouds. A core challenge is the lack of paired training data. We address this by converting
real AV logs into dashcam-style videos via 4D Gaussian Splatting (4DGS) reconstruction and
novel-view rendering. Sensor2Sensor then utilizes a diffusion architecture to perform the generative
conversion. We perform comprehensive quantitative evaluations on the fidelity and realism of the
generated sensor data. We demonstrate Sensor2Sensor's practical utility by converting challenging
in-the-wild internet and dashcam footage into realistic, multi-modal data formats, further unlocking
vast external data sources for AV development.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3576 - Sensor2Sensor - Cross-Embodiment Sensor Conversion for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jiahao, Sun, Bo, Bai, Yijing, Casser, Vincent, Peng, Songyou, Zhu, Zehao, Shih, Meng-Li, Masotto, Xander, Su, Shih-Yang, Parvate, Kanaad, Ge, Tiancheng, Bieske, Linn, Anguelov, Dragomir, Tan, Mingxing, Jiang, Chiyu Max

