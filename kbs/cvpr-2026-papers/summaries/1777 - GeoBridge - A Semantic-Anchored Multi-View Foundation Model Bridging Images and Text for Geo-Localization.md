---
doc_type: short
full_text: sources/1777 - GeoBridge - A Semantic-Anchored Multi-View Foundation Model Bridging Images and Text for Geo-Localization.md
---

# 1777. GeoBridge: A Semantic-Anchored Multi-View Foundation Model Bridging Images and Text for Geo-Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoBridge: A Semantic-Anchored Multi-View Foundation Model Bridging Images and Text for Geo-Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_GeoBridge_A_Semantic-Anchored_Multi-View_Foundation_Model_Bridging_Images_and_Text_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_GeoBridge_A_Semantic-Anchored_Multi-View_Foundation_Model_Bridging_Images_and_Text_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-view geo-localization infers a location by retrieving geo-tagged reference images that
visually correspond to a query image. However, the traditional satellite-centric paradigm limits
robustness when high-resolution or up-to-date satellite imagery is unavailable. It further
underexploits complementary cues across views (e.g., drone, satellite, and street) and modalities
(e.g., language and image). To address these challenges, we propose GeoBridge, a novel model that
performs bidirectional matching across views and supports language-to-image retrieval. Going beyond
traditional satellite-centric formulations, GeoBridge builds on a novel semantic-anchor mechanism
that bridges multi-view features through textual descriptions for robust, flexible localization. In
support of this task, we construct GeoLoc, the first large-scale, cross-modal, and multi-view
aligned dataset comprising over 50,000 pairs of drone, street-view panorama, and satellite images as
well as their textual descriptions, collected from 36 countries, ensuring both geographic and
semantic alignment. We performed broad evaluations across multiple tasks. Experiments confirm that
GeoLoc pre-training markedly improves geo-location accuracy for GeoBridge while promoting
cross-domain generalization and cross-modal knowledge transfer. Code, dataset, and pretrained models
will be released at https://github.com/MiliLab/GeoBridge.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1777 - GeoBridge - A Semantic-Anchored Multi-View Foundation Model Bridging Images and Text for Geo-Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Zixuan, Zhang, Jing, Wang, Di, Zhou, Zidie, Liu, Wenbin, Guo, Haonan, Wang, En, Du, Bo

