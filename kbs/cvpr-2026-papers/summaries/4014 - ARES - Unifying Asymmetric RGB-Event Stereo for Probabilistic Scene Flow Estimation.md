---
doc_type: short
full_text: sources/4014 - ARES - Unifying Asymmetric RGB-Event Stereo for Probabilistic Scene Flow Estimation.md
---

# 4014. ARES: Unifying Asymmetric RGB-Event Stereo for Probabilistic Scene Flow Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ARES: Unifying Asymmetric RGB-Event Stereo for Probabilistic Scene Flow Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_ARES_Unifying_Asymmetric_RGB-Event_Stereo_for_Probabilistic_Scene_Flow_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_ARES_Unifying_Asymmetric_RGB-Event_Stereo_for_Probabilistic_Scene_Flow_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating dense three dimensional motion in dynamic high speed scenes remains challenging due to
motion blur, illumination variation, and the limited temporal resolution of conventional cameras. We
introduce ARES, a unified framework for Asymmetric RGB-Event Stereo that addresses these issues
through a hybrid setup where an event camera captures fine grained temporal dynamics and an RGB
camera provides rich spatial structure. To integrate these heterogeneous modalities, we propose
Multimodal Contextual Attention, a transformer based fusion mechanism that attends to spatial and
temporal contexts under cross view constraints and forms a unified correspondence space for
disparity and optical flow estimation. Building on this shared representation, we introduce Temporal
Disparity Posterior Fusion, a probabilistic framework that models the evolution of disparity
posteriors to infer disparity change and recover metrically coherent scene flow. Trained with sparse
supervision and dense self consistency cues, our ARES achieves geometrically consistent and
temporally stable three dimensional motion estimation across diverse driving scenarios. Experiments
show that ARES attains state of the art performance in scene flow estimation among RGB-event stereo
methods, establishing a principled path toward unified asymmetric multimodal stereo sensing. Code
available at the project website.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/4014 - ARES - Unifying Asymmetric RGB-Event Stereo for Probabilistic Scene Flow Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Jie Long, Lee, Gim Hee

