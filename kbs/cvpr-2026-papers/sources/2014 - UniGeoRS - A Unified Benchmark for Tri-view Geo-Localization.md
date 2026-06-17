---
doc_type: source
venue: CVPR 2026
paper_index: 2014
---

# 2014. UniGeoRS: A Unified Benchmark for Tri-view Geo-Localization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_UniGeoRS_A_Unified_Benchmark_for_Tri-view_Geo-Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_UniGeoRS_A_Unified_Benchmark_for_Tri-view_Geo-Localization_CVPR_2026_paper.pdf
- Authors: Liang, Xiao, Tang, Huaizhi, Zhang, Feiyang, Yuan, Shiji, Hu, Chun, Zheng, Dezhi, Ma, Kang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2014 - UniGeoRS - A Unified Benchmark for Tri-view Geo-Localization]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]

## Abstract

Cross-view geo-localization (CVGL) aims to estimate an image's geographic location by matching it
with geo-referenced images from different viewpoints, supporting applications such as autonomous
driving, UAV navigation, and visual surveillance. However, due to the high cost of image collection,
current CVGL datasets often suffer from limited diversity in both drone and ground imagery, which
constrains model generalization. Furthermore, existing methods primarily focus on either
ground-to-satellite or drone-to-satellite matching, lacking a unified framework capable of handling
image matching across all three platforms: satellite, drone, and ground. To this end, we introduce
the Unified Geo-localization dataset with Real-world and Synthetic imagery (UniGeoRS), a
comprehensive benchmark featuring satellite, drone, and ground-view images, with a particular
emphasis on the richness and diversity of drone and ground perspectives, enabling more realistic and
flexible evaluations of CVGL. Additionally, we propose Cross-Attention-based Matching Enhancement
(CAME), a unified framework for CVGL. By dynamically aggregating contextual information from
top-ranked candidates, CAME refines feature representations and enhances cross-view matching
robustness. Experimental results show (1) The Proposed UniGeoRS benchmark is necessary for training
and evaluating the CVGL model across all three platforms. (2) UniGeoRS improves model generalization
across diverse conditions. (3) CAME consistently boosts performance across state-of-the-art CVGL
approaches.

