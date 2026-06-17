---
doc_type: short
full_text: sources/0913 - Event-based Visual Deformation Measurement.md
---

# 0913. Event-based Visual Deformation Measurement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Event-based Visual Deformation Measurement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Event-based_Visual_Deformation_Measurement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Event-based_Visual_Deformation_Measurement_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Deformation Measurement (VDM) aims to recover dense deformation fields by tracking surface
motion from camera observations. Traditional image-based methods rely on minimal inter-frame motion
to constrain the correspondence search space, which limits their applicability to highly dynamic
scenes or necessitates high-speed cameras at the cost of prohibitive storage and computational
overhead. We propose an event-frame fusion framework that exploits events for temporally dense
motion cues and frames for spatially dense precise estimation. Revisiting the solid elastic modeling
prior, we propose an Affine Invariant Simplicial (AIS) framework. It partitions the deformation
field into linearized sub-regions with low-parametric representation, effectively mitigating motion
ambiguities arising from sparse and noisy events. To speed up optimization and reduce error
accumulation, a neighborhood-greedy optimization strategy is introduced, enabling well-converged
sub-regions to guide their poorly-converged neighbors, effectively suppress local error accumulation
in long-term dense tracking. To evaluate the proposed method, a benchmark dataset with temporally
aligned event streams and frames is established, encompassing over 120 sequences spanning diverse
deformation scenarios. Experimental results show that our method outperforms the state-of-the-art
baseline by 1.6x in survival rate. Remarkably, it achieves this using only 18.9% of the data storage
and processing resources of high-speed video methods.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]

## Source note

- [[sources/0913 - Event-based Visual Deformation Measurement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yuliang, Zhai, Wei, Cui, Yuxin, Zhao, Tiesong, Cao, Yang, Zha, Zheng-Jun

