---
doc_type: source
venue: CVPR 2026
paper_index: 2825
---

# 2825. GeoSURGE: Geo-localization using Semantic Fusion with Hierarchy of Geographic Embeddings

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Daruna_GeoSURGE_Geo-localization_using_Semantic_Fusion_with_Hierarchy_of_Geographic_Embeddings_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Daruna_GeoSURGE_Geo-localization_using_Semantic_Fusion_with_Hierarchy_of_Geographic_Embeddings_CVPR_2026_paper.pdf
- Authors: Daruna, Angel, Meegan, Nicholas, Chiu, Han-Pang, Samarasekera, Supun, Kumar, Rakesh
- Local PDF: not downloaded

## Linked summary

- [[summaries/2825 - GeoSURGE - Geo-localization using Semantic Fusion with Hierarchy of Geographic Embeddings]]

## Concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Abstract

Worldwide visual geo-localization aims to determine the geographic location of an image anywhere on
Earth using only its visual content. Despite recent progress, learning expressive representations of
geographic space remains challenging due to the inherently low-dimensional nature of geographic
coordinates. We formulate global geo-localization as aligning the visual representation of a query
image with a learned geographic representation. Our approach explicitly models the world as a
hierarchy of learned geographic embeddings, enabling a distributed and multi-scale representation of
geographic space. In addition, we introduce a semantic fusion module that efficiently integrates
appearance features with semantic segmentation through latent cross-attention, producing a more
robust visual representation for localization. Experiments on five widely used geo-localization
benchmarks demonstrate that our method achieves new state-of-the-art results on 22 of 25 reported
metrics. Ablation studies show that these improvements are primarily driven by the proposed
geographic representation and semantic fusion mechanism.

