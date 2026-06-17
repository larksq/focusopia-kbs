---
doc_type: short
full_text: sources/2725 - Joint Learning of General and Diverse Patterns with Mixture of Memory Experts for Weakly-Supervised Video Anomaly Detection.md
---

# 2725. Joint Learning of General and Diverse Patterns with Mixture of Memory Experts for Weakly-Supervised Video Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Joint Learning of General and Diverse Patterns with Mixture of Memory Experts for Weakly-Supervised Video Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Joint_Learning_of_General_and_Diverse_Patterns_with_Mixture_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Joint_Learning_of_General_and_Diverse_Patterns_with_Mixture_of_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly-supervised Video Anomaly Detection (wVAD) aims to detect abnormal events using only binary
labels, making it challenging to capture both the diversity of anomalies and their shared semantic
cues. Existing methods either focus on a generic anomaly pattern, achieving strong generalization
but weak discrimination, or rely on class-level diversity modeling, which ignores shared semantics
and suffers from limited generalization. To overcome these limitations, we propose the Mixture of
Memory Experts (MoME), a unified framework that jointly learns general and diverse patterns. Each
expert in MoME possesses an internal memory for fine-grained specialization and shares an external
memory for general knowledge aggregation. To enhance semantic diversity and improve generalization
beyond coarse class-level supervision, we introduce an Anomaly Prototype Router that leverages large
language models to construct generalized anomaly prototypes for semantically guided expert routing.
Moreover, balanced routing, expert diversity, and enhanced pattern discriminability are ensured by
the regularization loss for APR, the distinctiveness loss for experts, and reconstruction together
with memory tasks, respectively. Extensive experiments on UCF-Crime and XD-Violence demonstrate that
our approach achieves state-of-the-art performance, validating the effectiveness of jointly modeling
generality and diversity for robust anomaly detection.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2725 - Joint Learning of General and Diverse Patterns with Mixture of Memory Experts for Weakly-Supervised Video Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Bo, Chen, Junxi, Wu, Zhe, Gao, Feng, Yang, Fan, Su, Li, Wang, Yaowei

