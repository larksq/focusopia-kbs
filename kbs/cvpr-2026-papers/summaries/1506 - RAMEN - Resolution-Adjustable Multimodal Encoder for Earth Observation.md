---
doc_type: short
full_text: sources/1506 - RAMEN - Resolution-Adjustable Multimodal Encoder for Earth Observation.md
---

# 1506. RAMEN: Resolution-Adjustable Multimodal Encoder for Earth Observation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAMEN: Resolution-Adjustable Multimodal Encoder for Earth Observation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Houdre_RAMEN_Resolution-Adjustable_Multimodal_Encoder_for_Earth_Observation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Houdre_RAMEN_Resolution-Adjustable_Multimodal_Encoder_for_Earth_Observation_CVPR_2026_paper.pdf

## Abstract-backed summary

Earth observation (EO) data spans a wide range of spatial, spectral, and temporal resolutions, from
high-resolution optical imagery to low resolution multispectral products or radar time series. While
recent foundation models have improved multimodal integration for learning meaningful
representations, they often expect fixed input resolutions or are based on sensor-specific encoders
limiting generalization across heterogeneous EO modalities. To overcome these limitations we
introduce RAMEN, a resolution-adjustable multimodal encoder that learns a shared visual
representation across EO data in a fully sensor-agnostic manner. RAMEN treats the modality and
spatial and temporal resolutions as key input data features, enabling coherent analysis across
modalities within a unified latent space. Its main methodological contribution is to define spatial
resolution as a controllable output parameter, giving users direct control over the desired level of
detail at inference and allowing explicit trade-offs between spatial precision and computational
cost. We train a single, unified transformer encoder reconstructing masked multimodal EO data drawn
from diverse sources, ensuring generalization across sensors and resolutions. Once pretrained, RAMEN
transfers effectively to both known and unseen sensor configurations and outperforms larger
state-of-the-art models on the community-standard PANGAEA benchmark, containing various multi-sensor
and multi-resolution downstream tasks. Our code and pretrained model will be released upon
acceptance.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1506 - RAMEN - Resolution-Adjustable Multimodal Encoder for Earth Observation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Houdré, Nicolas, Marcos, Diego, de Turckheim, Hugo Riffaud, Ienco, Dino, Wendling, Laurent, Kurtz, Camille, Lobry, Sylvain

