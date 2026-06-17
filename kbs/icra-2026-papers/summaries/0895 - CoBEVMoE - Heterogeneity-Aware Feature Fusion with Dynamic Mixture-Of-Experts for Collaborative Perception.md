---
doc_type: short
full_text: sources/0895 - CoBEVMoE - Heterogeneity-Aware Feature Fusion with Dynamic Mixture-Of-Experts for Collaborative Perception.md
---

# 0895. CoBEVMoE: Heterogeneity-Aware Feature Fusion with Dynamic Mixture-Of-Experts for Collaborative Perception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CoBEVMoE: Heterogeneity-Aware Feature Fusion with Dynamic Mixture-Of-Experts for Collaborative Perception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17107v2
- PDF: https://arxiv.org/pdf/2509.17107v2

## Abstract-backed summary

Collaborative perception aims to extend sensing coverage and improve perception accuracy by sharing
information among multiple agents. However, due to differences in viewpoints and spatial positions,
agents often acquire heterogeneous observations. Existing intermediate fusion methods primarily
focus on aligning similar features, often overlooking the perceptual diversity among agents. To
address this limitation, we propose CoBEVMoE, a novel collaborative perception framework that
operates in the Bird's Eye View (BEV) space and incorporates a Dynamic Mixture-of-Experts (DMoE)
architecture. In DMoE, each expert is dynamically generated based on the input features of a
specific agent, enabling it to extract distinctive and reliable cues while attending to shared
semantics. This design allows the fusion process to explicitly model both feature similarity and
heterogeneity across agents. Furthermore, we introduce a Dynamic Expert Metric Loss (DEML) to
enhance inter-expert diversity and improve the discriminability of the fused representation.
Extensive experiments on the OPV2V and DAIR-V2X-C datasets demonstrate that CoBEVMoE achieves
state-of-the-art performance. Specifically, it improves the IoU for Camera-based BEV segmentation by
+1.5% on OPV2V and the AP@0.5 for LiDAR-based 3D object detection by +3.0% on DAIR-V2X-C, verifying
the effectiveness of expert-based heterogeneous feature modeling in multi-agent collaborative
perception. The source code will be made publicly available at https://github.com/godk0509/CoBEVMoE.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/address-this|Address This]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0895 - CoBEVMoE - Heterogeneity-Aware Feature Fusion with Dynamic Mixture-Of-Experts for Collaborative Perception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lingzhao Kong, Jiacheng Lin, Siyu Li, Kai Luo, Zhiyong Li, Kailun Yang

