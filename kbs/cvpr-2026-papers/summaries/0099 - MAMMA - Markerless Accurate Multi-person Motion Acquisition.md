---
doc_type: short
full_text: sources/0099 - MAMMA - Markerless Accurate Multi-person Motion Acquisition.md
---

# 0099. MAMMA: Markerless Accurate Multi-person Motion Acquisition

**Source type:** CVPR 2026 accepted paper
**Paper title:** MAMMA: Markerless Accurate Multi-person Motion Acquisition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Velasquez_MAMMA_Markerless_Accurate_Multi-person_Motion_Acquisition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Velasquez_MAMMA_Markerless_Accurate_Multi-person_Motion_Acquisition_CVPR_2026_paper.pdf

## Abstract-backed summary

We present MAMMA, a markerless motion-capture pipeline that accurately recovers SMPL-X parameters
from multi-view video. Traditional motion-capture systems rely on physical markers. Although they
offer high accuracy, their requirements of specialized hardware, manual marker placement, and
extensive post-processing make them costly and time-consuming. Recent learning-based methods attempt
to overcome these limitations, but most are designed for single-person capture, rely on sparse
keypoints, or struggle with occlusions and physical interactions. In this work, we introduce a
method that predicts dense 2D contact-aware and visibility-aware surface landmarks conditioned on
segmentation masks, enabling person-specific correspondence estimation even under heavy occlusion.
We employ a novel architecture that exploits learnable queries for each landmark. We demonstrate
that our approach can handle complex person--person interaction and offers greater accuracy than
existing methods. To train our network, we construct a large, synthetic multi-view dataset combining
human motions from diverse sources, including extreme poses, hand motions, and close interactions.
Our dataset yields high-variability synthetic sequences with rich body contact and occlusion, and
includes SMPL-X ground-truth annotations with dense 2D landmarks. The result is a system capable of
accurately capturing human motion without the need for markers. Our approach offers competitive
reconstruction quality compared to commercial marker-based motion-capture solutions, without the
extensive manual cleanup. Finally, we address the absence of common benchmarks for dense-landmark
prediction and markerless motion capture by introducing two evaluation settings built from real
multi-view sequences. https://mamma.is.tue.mpg.de/

## Key concepts

- [[concepts/feature-matching|Feature Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0099 - MAMMA - Markerless Accurate Multi-person Motion Acquisition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Velasquez, Hanz Cuevas, Yiannakidis, Anastasios, Shin, Soyong, Becherini, Giorgio, Höschle, Markus, Tesch, Joachim, Obersat, Taylor, Alexiadis, Tsvetelina, Halilaj, Eni, Black, Michael J.

