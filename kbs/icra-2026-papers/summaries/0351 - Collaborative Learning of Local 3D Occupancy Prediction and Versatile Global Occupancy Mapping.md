---
doc_type: short
full_text: sources/0351 - Collaborative Learning of Local 3D Occupancy Prediction and Versatile Global Occupancy Mapping.md
---

# 0351. Collaborative Learning of Local 3D Occupancy Prediction and Versatile Global Occupancy Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Collaborative Learning of Local 3D Occupancy Prediction and Versatile Global Occupancy Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.13596v3
- PDF: https://arxiv.org/pdf/2504.13596v3

## Abstract-backed summary

Vision-based 3D semantic occupancy prediction is vital for autonomous driving, enabling unified
modeling of static infrastructure and dynamic agents. Global occupancy maps serve as long-term
memory priors, providing valuable historical context that enhances local perception. This is
particularly important in challenging scenarios such as occlusion or poor illumination, where
current and nearby observations may be unreliable or incomplete. Priors aggregated from previous
traversals under better conditions help fill gaps and enhance the robustness of local 3D occupancy
prediction. In this paper, we propose Long-term Memory Prior Occupancy (LMPOcc), a plug-and-play
framework that incorporates global occupancy priors to boost local prediction and simultaneously
updates global maps with new observations. To realize the information gain from global priors, we
design an efficient and lightweight Current-Prior Fusion module that adaptively integrates prior and
current features. Meanwhile, we introduce a model-agnostic prior format to enable continual updating
of global occupancy and ensure compatibility across diverse prediction baselines. LMPOcc achieves
state-of-the-art local occupancy prediction performance validated on the Occ3D-nuScenes benchmark,
especially on static semantic categories. Furthermore, we verify LMPOcc's capability to build
large-scale global occupancy maps through multi-vehicle crowdsourcing, and utilize occupancy-derived
dense depth to support the construction of 3D open-vocabulary maps. Our method opens up a new
paradigm for continuous global information updating and storage, paving the way towards more
comprehensive and scalable scene understanding in large outdoor environments.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/long-term|Long Term]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/outdoor-environments|Outdoor Environments]]

## Source note

- [[sources/0351 - Collaborative Learning of Local 3D Occupancy Prediction and Versatile Global Occupancy Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shanshuai Yuan, Julong Wei, Muer Tie, Xiangyun Ren, Zhongxue Gan, Wenchao Ding

