---
doc_type: short
full_text: sources/2582 - GeoFlow - Real-Time Fine-Grained Cross-View Geolocalization via Iterative Flow Prediction.md
---

# 2582. GeoFlow: Real-Time Fine-Grained Cross-View Geolocalization via Iterative Flow Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoFlow: Real-Time Fine-Grained Cross-View Geolocalization via Iterative Flow Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Abu_Lehyeh_GeoFlow_Real-Time_Fine-Grained_Cross-View_Geolocalization_via_Iterative_Flow_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Abu_Lehyeh_GeoFlow_Real-Time_Fine-Grained_Cross-View_Geolocalization_via_Iterative_Flow_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate and fast localization is vital for safe autonomous navigation in GPS-denied areas.
Fine-Grained Cross-View Geolocalization (FG-CVG) aims to estimate the precise 2-Degree-of-Freedom
(2-DoF) location of a ground image relative to a satellite image. However, current methods force a
difficult trade-off, with high-accuracy models being slow for real-time use. In this paper, we
introduce GeoFlow, a new approach that offers a lightweight and highly efficient framework that
breaks this accuracy-speed trade-off. Our technique learns a direct probabilistic mapping,
predicting the displacement (in distance and direction) required to correct any given location
hypothesis. This is complemented by our novel inference algorithm, Iterative Refinement Sampling
(IRS). Instead of trusting a single prediction, IRS refines a population of hypotheses, allowing
them to iteratively 'flow' from random starting points to a robust, converged consensus. Even its
iterative nature, this approach offers flexible inference-time scaling, allowing a direct trade-off
between performance and computation without any re-training. Experiments on the KITTI and VIGOR
datasets show that GeoFlow achieves state-of-the-art efficiency, running at real-time speeds of 29
FPS while maintaining competitive localization accuracy. This work opens a new path for the
development of practical real-time geolocalization systems.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]

## Source note

- [[sources/2582 - GeoFlow - Real-Time Fine-Grained Cross-View Geolocalization via Iterative Flow Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Abu Lehyeh, Ayesh, Zhang, Xiaohan, Arrabi, Ahmad, Sultani, Waqas, Chen, Chen, Wshah, Safwan

