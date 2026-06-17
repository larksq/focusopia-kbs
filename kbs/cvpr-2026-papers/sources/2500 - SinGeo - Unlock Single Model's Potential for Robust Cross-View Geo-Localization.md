---
doc_type: source
venue: CVPR 2026
paper_index: 2500
---

# 2500. SinGeo: Unlock Single Model's Potential for Robust Cross-View Geo-Localization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_SinGeo_Unlock_Single_Models_Potential_for_Robust_Cross-View_Geo-Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_SinGeo_Unlock_Single_Models_Potential_for_Robust_Cross-View_Geo-Localization_CVPR_2026_paper.pdf
- Authors: Chen, Yang, Chen, Xieyuanli, Li, Junxiang, Tang, Jie, Wu, Tao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2500 - SinGeo - Unlock Single Model's Potential for Robust Cross-View Geo-Localization]]

## Concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

Robust cross-view geo-localization (CVGL) remains challenging despite the surge in recent progress.
Existing methods still rely on field-of-view (FoV)-specific training paradigms, where models are
optimized under a fixed FoV but collapse when tested on unseen FoVs and unknown orientations. This
limitation necessitates deploying multiple models to cover diverse variations. Although studies have
explored dynamic FoV training by simply randomizing FoVs, they failed to achieve robustness across
diverse conditions---implicitly assuming all FoVs are equally difficult. To address this gap, we
present SinGeo, a simple yet powerful framework that enables a single model to realize robust
cross-view geo-localization without additional modules or explicit transformations. SinGeo employs a
dual discriminative learning architecture that enhances intra-view discriminability within both
ground and satellite branches, and is the first to introduce a curriculum learning strategy to
achieve robust CVGL. Extensive evaluations on four benchmark datasets reveal that SinGeo sets
state-of-the-art (SOTA) results under diverse conditions, and notably outperforms methods
specifically trained for extreme FoVs. Beyond superior performance, SinGeo also exhibits
cross-architecture transferability. Furthermore, we propose a consistency evaluation method to
objectively assess model stability under varying views, providing an objective perspective for
understanding and advancing robustness in future CVGL research. Codes are available at:
https://github.com/Yangchen-nudt/SinGeo.

