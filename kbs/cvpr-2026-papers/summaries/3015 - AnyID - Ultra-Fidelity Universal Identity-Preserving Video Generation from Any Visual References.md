---
doc_type: short
full_text: sources/3015 - AnyID - Ultra-Fidelity Universal Identity-Preserving Video Generation from Any Visual References.md
---

# 3015. AnyID: Ultra-Fidelity Universal Identity-Preserving Video Generation from Any Visual References

**Source type:** CVPR 2026 accepted paper
**Paper title:** AnyID: Ultra-Fidelity Universal Identity-Preserving Video Generation from Any Visual References
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_AnyID_Ultra-Fidelity_Universal_Identity-Preserving_Video_Generation_from_Any_Visual_References_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_AnyID_Ultra-Fidelity_Universal_Identity-Preserving_Video_Generation_from_Any_Visual_References_CVPR_2026_paper.pdf

## Abstract-backed summary

Identity-preserving video generation offers powerful tools for creative expression, allowing users
to customize videos featuring their beloved characters. However, prevailing methods are typically
designed and optimized for a single identity reference. This underlying assumption restricts
creative flexibility by inadequately accommodating diverse real-world input formats. Relying on a
single source also constitutes an ill-posed scenario, causing an inherently ambiguous setting that
makes it difficult for the model to faithfully reproduce an identity across novel contexts. To
address these issues, we present AnyID, an ultra-fidelity identity-preservation video generation
framework that features two core contributions. First, we introduce a scalable omni-referenced
architecture that effectively unifies heterogeneous identity inputs (e.g., faces, portraits, and
videos) into a cohesive representation. Second, we propose a primary-referenced generation paradigm,
which designates one reference as a canonical anchor and uses a novel differential prompt to enable
precise, attribute-level controllability. We conduct training on a large-scale, meticulously curated
dataset to ensure robustness and high fidelity, and then perform a final fine-tuning stage using
reinforcement learning. This process leverages a preference dataset constructed from human
evaluations, where annotators performed pairwise comparisons of videos based on two key criteria:
identity fidelity and prompt controllability. Extensive evaluations validate that AnyID achieves
ultra-high identity fidelity as well as superior attribute-level controllability across different
task settings. Project page: https://johnneywang.github.io/AnyID-webpage.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3015 - AnyID - Ultra-Fidelity Universal Identity-Preserving Video Generation from Any Visual References]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jiahao, Sheng, Hualian, Cai, Sijia, Yang, Yuxiao, Zhang, Weizhan, Yan, Caixia, Deng, Bing, Ye, Jieping

