---
doc_type: source
venue: CVPR 2026
paper_index: 2450
---

# 2450. Forecasting 3D Scanpaths in Egocentric Video

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ryan_Forecasting_3D_Scanpaths_in_Egocentric_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ryan_Forecasting_3D_Scanpaths_in_Egocentric_Video_CVPR_2026_paper.pdf
- Authors: Ryan, Fiona, Ananthabhotla, Ishwarya, Qian, Yijun, Hoffman, Judy, Rehg, James M., Ithapu, Vamsi Krishna, Murdock, Calvin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2450 - Forecasting 3D Scanpaths in Egocentric Video]]

## Concepts

- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Abstract

Forecasting gaze behavior is an important task for understanding user intent and creating AR/VR
systems that can anticipate where users will look and interact next. While prior works have
addressed predicting scanpaths in static images, forecasting gaze in egocentric videos presents new
challenges due to the dynamic nature of the scene and the camera wearer's continuous movement
through the 3D environment. To address these challenges, we formulate the novel task of egocentric
scanpath prediction as forecasting a sequence of future fixations in 3D Cartesian coordinates
relative to the last observed camera pose, producing a 3D scanpath that is grounded in the
environment. We propose a transformer architecture that leverages egocentric video frames, head
pose, and past 3D gaze observations to predict future 3D fixation sequences. We evaluate our method
on the Aria Digital Twin dataset. Our findings establish a baseline for the novel task of 3D
scanpath prediction and highlight important architectural elements for our task.

