---
doc_type: short
full_text: sources/2520 - Stable Spike - Dual Consistency Optimization via Bitwise AND Operations for Spiking Neural Networks.md
---

# 2520. Stable Spike: Dual Consistency Optimization via Bitwise AND Operations for Spiking Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stable Spike: Dual Consistency Optimization via Bitwise AND Operations for Spiking Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_Stable_Spike_Dual_Consistency_Optimization_via_Bitwise_AND_Operations_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_Stable_Spike_Dual_Consistency_Optimization_via_Bitwise_AND_Operations_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Although the temporal spike dynamics of spiking neural networks (SNNs) enable low-power temporal
capture capabilities, they also incur inherent inconsistencies that severely compromise
representation. In this paper, we perform dual consistency optimization via Stable Spike to mitigate
this problem, thereby improving the recognition performance of SNNs. With the hardware-friendly
"AND" bit operation, we efficiently decouple the stable spike skeleton from the multi-timestep spike
maps, which captures critical semantics and reduces the inconsistency from variable noise spikes.
Enforcing the unstable spike maps to converge to the stable spike skeleton significantly improves
the inherent consistency across timesteps. Furthermore, we inject amplitude-aware spike noise into
the stable spike skeleton to diversify the representations while preserving consistent semantics.
The SNN is encouraged to produce perturbation-consistent predictions, thereby contributing to
generalization. Extensive experiments across multiple architectures and datasets validate the
effectiveness and versatility of our method. In particular, our method significantly advances
neuromorphic object recognition under ultra-low latency, improving accuracy by up to 8.33%. This
will help unlock the full power consumption and speed potential of SNNs.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]

## Source note

- [[sources/2520 - Stable Spike - Dual Consistency Optimization via Bitwise AND Operations for Spiking Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Yongqi, Yang, Kunshan, Li, Linze, Zhang, Yiyang, Jing, Mengmeng, Zuo, Lin

