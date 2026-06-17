---
doc_type: source
venue: CVPR 2026
paper_index: 2011
---

# 2011. RaUF: Learning the Spatial Uncertainty Field of Radar

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_RaUF_Learning_the_Spatial_Uncertainty_Field_of_Radar_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_RaUF_Learning_the_Spatial_Uncertainty_Field_of_Radar_CVPR_2026_paper.pdf
- Authors: Wang, Shengpeng, Wang, Kuangyu, Wang, Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/2011 - RaUF - Learning the Spatial Uncertainty Field of Radar]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Abstract

Millimeter-wave radar offers unique advantages in adverse weather but suffers from low spatial
fidelity, severe azimuth ambiguity, and clutter-induced spurious returns. Existing methods mainly
focus on improving spatial perception effectiveness via coarse-to-fine cross-modal supervision, yet
often overlook the ambiguous feature-to-label mapping, which may lead to ill-posed geometric
inference and pose fundamental challenges to downstream perception tasks. In this work, we propose
RaUF, a spatial uncertainty field learning framework that models radar measurements through their
physically grounded anisotropic properties. To resolve conflicting feature-to-label mapping, we
design an anisotropic probabilistic model that learns fine-grained uncertainty. To further enhance
reliability, we propose a Bidirectional Domain Attention mechanism that exploits the mutual
complementarity between spatial structure and Doppler consistency, effectively suppressing spurious
or multipath-induced reflections. Extensive experiments on public benchmarks and real-world datasets
demonstrate that RaUF delivers highly reliable spatial detections with well-calibrated uncertainty.
Moreover, downstream case studies further validate the enhanced reliability and scalability of RaUF
under challenging real-world driving scenarios. Our project will be available at
https://shengpeng.wang/rauf.

