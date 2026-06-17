---
doc_type: short
full_text: sources/2465 - FaceCam - Portrait Video Camera Control via Scale-Aware Conditioning.md
---

# 2465. FaceCam: Portrait Video Camera Control via Scale-Aware Conditioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FaceCam: Portrait Video Camera Control via Scale-Aware Conditioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_FaceCam_Portrait_Video_Camera_Control_via_Scale-Aware_Conditioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_FaceCam_Portrait_Video_Camera_Control_via_Scale-Aware_Conditioning_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce FaceCam, a system that generates video under customizable camera trajectories for
monocular human portrait video input. Recent camera control approaches based on large
video-generation models have shown promising progress but often exhibit geometric distortions and
visual artifacts on portrait videos due to scale-ambiguous camera representations or 3D
reconstruction errors. To overcome these limitations, we propose a face-tailored scale-aware
representation for camera transformations that provides deterministic conditioning without relying
on 3D priors. We train a video generation model on both multi-view studio captures and in-the-wild
monocular videos, and introduce two camera-control data generation strategies: synthetic camera
motion and multi-shot stitching, to exploit stationary training cameras while generalizing to
dynamic, continuous camera trajectories at inference time. Experiments on Ava-256 dataset and
diverse in-the-wild videos demonstrate that FaceCam achieves superior performance in camera
controllability, visual quality, identity and motion preservation.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2465 - FaceCam - Portrait Video Camera Control via Scale-Aware Conditioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lyu, Weijie, Yang, Ming-Hsuan, Shu, Zhixin

