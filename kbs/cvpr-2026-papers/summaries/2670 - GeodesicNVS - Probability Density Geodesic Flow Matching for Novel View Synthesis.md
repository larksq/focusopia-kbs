---
doc_type: short
full_text: sources/2670 - GeodesicNVS - Probability Density Geodesic Flow Matching for Novel View Synthesis.md
---

# 2670. GeodesicNVS: Probability Density Geodesic Flow Matching for Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeodesicNVS: Probability Density Geodesic Flow Matching for Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GeodesicNVS_Probability_Density_Geodesic_Flow_Matching_for_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GeodesicNVS_Probability_Density_Geodesic_Flow_Matching_for_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in generative modeling have substantially enhanced novel view synthesis, yet
maintaining consistency across viewpoints remains challenging. Diffusion-based models rely on
stochastic noise-to-data transitions, which obscure deterministic structures and yield inconsistent
view predictions. We advocate a Data-to-Data Flow Matching framework that learns deterministic
transformations between paired views, enhancing view-consistent synthesis through explicit data
coupling. Building on this, we propose Probability Density Geodesic Flow Matching (PDG-FM), which
aligns interpolation trajectories with density-based geodesics of a data manifold. To enable
tractable geodesic estimation, we employ a teacher-student framework that distills density-based
geodesic interpolants into an efficient ambient-space predictor. Empirically, our method surpasses
diffusion-based baselines on Objaverse and GSO30 datasets, demonstrating improved structural
coherence and smoother transitions across views. These results highlight the advantages of
incorporating data-dependent geometric regularization into deterministic flow matching for
consistent novel view generation.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2670 - GeodesicNVS - Probability Density Geodesic Flow Matching for Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xuqin, Wu, Tao, Zhang, Yanfeng, Liu, Lu, Sun, Mingwei, Wang, Yongliang, Zeller, Niclas, Cremers, Daniel

