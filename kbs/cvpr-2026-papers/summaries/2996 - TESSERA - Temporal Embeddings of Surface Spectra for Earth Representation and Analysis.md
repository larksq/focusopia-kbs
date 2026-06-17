---
doc_type: short
full_text: sources/2996 - TESSERA - Temporal Embeddings of Surface Spectra for Earth Representation and Analysis.md
---

# 2996. TESSERA: Temporal Embeddings of Surface Spectra for Earth Representation and Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** TESSERA: Temporal Embeddings of Surface Spectra for Earth Representation and Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_TESSERA_Temporal_Embeddings_of_Surface_Spectra_for_Earth_Representation_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_TESSERA_Temporal_Embeddings_of_Surface_Spectra_for_Earth_Representation_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Satellite Earth-observation (EO) time series in the optical and microwave ranges are often irregular
due to orbital patterns and cloud obstruction, and while compositing addresses these issues, it
loses critical phenological information. To overcome this, we present TESSERA, a pixel-wise
foundation model for multi-modal (Sentinel-1/2) EO time series that learns robust, label-efficient
embeddings. During training, TESSERA uses Barlow Twins and sparse random temporal sampling to
enforce invariance to the selection of valid observations, aided by two key regularizers: global
shuffling to decorrelate spatial neighborhoods and mix-based regulation for invariance under extreme
sparsity. We find that for diverse classification, segmentation, and regression tasks, TESSERA
embeddings deliver state-of-the-art accuracy with high label efficiency, often requiring only a
small task head and minimal computation. To democratize access, adhere to FAIR principles, and
simplify use, we release global, annual, 10m, pixel-wise int8 embeddings together with open
weights/code and lightweight adaptation heads, providing practical tooling for large-scale retrieval
and inference at planetary scale. All code and data are available at
https://github.com/ucam-eo/tessera.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/2996 - TESSERA - Temporal Embeddings of Surface Spectra for Earth Representation and Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Zhengpeng, Atzberger, Clement, Jaffer, Sadiq, Knezevic, Jovana, Sormunen, Silja, Young, Robin, Lisaius, Madeline C., Immitzer, Markus, Jackson, Toby, Ball, James, Coomes, David A., Madhavapeddy, Anil, Blake, Andrew, Keshav, Srinivasan

