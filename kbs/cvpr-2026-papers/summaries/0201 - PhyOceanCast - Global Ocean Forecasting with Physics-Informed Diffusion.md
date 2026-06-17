---
doc_type: short
full_text: sources/0201 - PhyOceanCast - Global Ocean Forecasting with Physics-Informed Diffusion.md
---

# 0201. PhyOceanCast: Global Ocean Forecasting with Physics-Informed Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhyOceanCast: Global Ocean Forecasting with Physics-Informed Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PhyOceanCast_Global_Ocean_Forecasting_with_Physics-Informed_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PhyOceanCast_Global_Ocean_Forecasting_with_Physics-Informed_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Ocean dynamics drive global climate patterns and extreme weather events, making accurate
spatiotemporal forecasting essential for climate monitoring and marine operations. Traditional
Global Ocean Forecasting Systems (GOFSs) offer high accuracy predictions, yet remain computationally
expensive and fail to fully leverage growing historical data. Recent deep learning models have
achieved notable success, but still face three fundamental challenges: (1) they homogenize ocean
variables despite strong physical coupling via equation-of-state relationships; (2) they neglect
spherical geometry, resulting in severe distortions at high latitudes; and (3) they struggle to
model multi-scale temporal dynamics. We introduce PhyOceanCast, a physics-informed diffusion model
that overcomes these limitations through two key innovations. First, the Spherical Graph Attention
Network for Multi-scale Ocean Coupling (SGAN-MOC) preserves spherical topology while enabling
cross-variable interactions via heterogeneous encoding and k-hop-constrained attention. Second, the
Physics-Informed Wavelet Temporal Coherence (PWTC) module that decomposes ocean dynamics across
multiple scales with advection-diffusion constraints. PhyOceanCast forecasts 145 ocean variables,
including temperature, salinity, and velocity fields, across 36 depth levels plus sea surface
height. Extensive experiments demonstrate superior performance over diffusion, transformer, and
hybrid baselines, promising a new paradigm for global ocean canonical variable forecasting.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0201 - PhyOceanCast - Global Ocean Forecasting with Physics-Informed Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Qixiu, Zhu, Xiang, Li, Xiaoyong, Xu, Xiaolong

