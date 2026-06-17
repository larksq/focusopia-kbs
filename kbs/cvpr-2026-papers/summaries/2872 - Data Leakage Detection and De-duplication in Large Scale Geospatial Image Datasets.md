---
doc_type: short
full_text: sources/2872 - Data Leakage Detection and De-duplication in Large Scale Geospatial Image Datasets.md
---

# 2872. Data Leakage Detection and De-duplication in Large Scale Geospatial Image Datasets

**Source type:** CVPR 2026 accepted paper
**Paper title:** Data Leakage Detection and De-duplication in Large Scale Geospatial Image Datasets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Adimoolam_Data_Leakage_Detection_and_De-duplication_in_Large_Scale_Geospatial_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Adimoolam_Data_Leakage_Detection_and_De-duplication_in_Large_Scale_Geospatial_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

In our study, we conducted a comprehensive analysis of three widely used datasets in the domain of
building footprint extraction using deep neural networks: the INRIA Aerial Image Labelling dataset,
SpaceNet 2: Building Detection v2, and the AICrowd Mapping Challenge datasets. Our experiments
revealed several issues in the AICrowd Mapping Challenge dataset, where nearly 90% (about 250k) of
the training split images had identical copies, indicating a high level of duplicate data.
Additionally, we found that approximately 56k of the 60k images in the validation split were also
present in the training split, amounting to a 93% data leakage.Furthermore, we present a data
validation pipeline to address these issues of duplication and data leakage, which hinder the
performance of models trained on such datasets. Employing perceptual hashing techniques, this
pipeline is designed for efficient de-duplication and leakage identification. It aims to thoroughly
evaluate the quality of datasets before their use, thereby ensuring the reliability and robustness
of the trained models.

## Key concepts

- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/2872 - Data Leakage Detection and De-duplication in Large Scale Geospatial Image Datasets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Adimoolam, Yeshwanth Kumar, Poullis, Charalambos, Averkiou, Melinos

