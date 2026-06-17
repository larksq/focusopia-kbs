---
doc_type: source
venue: CVPR 2026
paper_index: 2235
---

# 2235. MV-Fashion: Towards Enabling Virtual Try-On and Size Estimation with Multi-View Paired Data

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Laczko_MV-Fashion_Towards_Enabling_Virtual_Try-On_and_Size_Estimation_with_Multi-View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Laczko_MV-Fashion_Towards_Enabling_Virtual_Try-On_and_Size_Estimation_with_Multi-View_CVPR_2026_paper.pdf
- Authors: Laczkó, Hunor, Jia, Libang, Truong, Loc-Phat, Hernández, Diego, Escalera, Sergio, Gonzalez, Jordi, Madadi, Meysam
- Local PDF: not downloaded

## Linked summary

- [[summaries/2235 - MV-Fashion - Towards Enabling Virtual Try-On and Size Estimation with Multi-View Paired Data]]

## Concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Abstract

Existing 4D human datasets fall short for fashion-specific research, lacking either realistic
garment dynamics or task-specific annotations. Synthetic datasets suffer from a realism gap, whereas
real-world captures lack the detailed annotations and paired data required for virtual try-on (VTON)
and size estimation tasks. To bridge this gap, we introduce MV-Fashion, a large-scale, multi-view
video dataset engineered for domain-specific fashion analysis. MV-Fashion features 3,273 sequences
(72.5 million frames) from 80 diverse subjects wearing 3-10 outfits each. It is designed to capture
complex, real-world garment dynamics, including multiple layers and varied styling (e.g. rolled
sleeves, tucked shirt). A core contribution is a rich data representation that includes pixel-level
semantic annotations, ground-truth material properties like elasticity, and 3D point clouds.
Crucially for VTON applications, MV-Fashion provides paired data: multi-view synchronized captures
of worn garments alongside their corresponding flat, catalogue images. We leverage this dataset to
establish baselines for fashion-centric tasks, including virtual try-on, clothing size estimation,
and novel view synthesis. The dataset is available at https://hunorlaczko.github.io/MV-Fashion.

