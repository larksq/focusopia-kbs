---
doc_type: short
full_text: sources/2080 - RAVEN - Radar Adaptive Vision Encoders for Efficient Chirp-wise Object Detection and Segmentation.md
---

# 2080. RAVEN: Radar Adaptive Vision Encoders for Efficient Chirp-wise Object Detection and Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAVEN: Radar Adaptive Vision Encoders for Efficient Chirp-wise Object Detection and Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sen_RAVEN_Radar_Adaptive_Vision_Encoders_for_Efficient_Chirp-wise_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sen_RAVEN_Radar_Adaptive_Vision_Encoders_for_Efficient_Chirp-wise_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce RAVEN, a deep learning architecture for processing frequency-modulated continuous-wave
(FMCW) radar data that is designed for high computational efficiency. RAVEN reduces computation by
using a learnable antenna mixer module on independent receiver state space encoders (SSM) to
compress the virtual MIMO array into a compact set of learned features and by performing per-chirp
inference with a calibrated early-exit rule, so the model reaches a decision using only a subset of
chirps in a radar frame. These design choices yield up to 170x lower computation and 4x lower
end-to-end latency than conventional frame-based radar backbones, while achieving state-of-the-art
detection and BEV free-space segmentation performance on automotive radar datasets.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2080 - RAVEN - Radar Adaptive Vision Encoders for Efficient Chirp-wise Object Detection and Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sen, Anuvab, Mohammad, Mir Sayeed, Mukhopadhyay, Saibal

