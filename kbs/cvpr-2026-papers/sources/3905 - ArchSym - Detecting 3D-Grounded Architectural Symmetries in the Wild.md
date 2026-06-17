---
doc_type: source
venue: CVPR 2026
paper_index: 3905
---

# 3905. ArchSym: Detecting 3D-Grounded Architectural Symmetries in the Wild

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_ArchSym_Detecting_3D-Grounded_Architectural_Symmetries_in_the_Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ArchSym_Detecting_3D-Grounded_Architectural_Symmetries_in_the_Wild_CVPR_2026_paper.pdf
- Authors: Chen, Hanyu, Cai, Ruojin, Marschner, Steve, Snavely, Noah
- Local PDF: not downloaded

## Linked summary

- [[summaries/3905 - ArchSym - Detecting 3D-Grounded Architectural Symmetries in the Wild]]

## Concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Abstract

Symmetry detection is a fundamental problem in computer vision, and symmetries serve as powerful
priors for downstream tasks. However, existing learning-based methods for detecting 3D symmetries
from single images have been almost exclusively trained and evaluated on object-centric or synthetic
datasets, and thus fail to generalize to real-world scenes. Furthermore, due to the inherent scale
ambiguity of monocular inputs, which makes localizing the 3D plane an ill-posed problem, many
existing works only predict the plane's orientation. In this paper, we address these limitations by
presenting the first framework for detecting *3D-grounded reflectional symmetries* from single,
in-the-wild RGB images, focusing on architectural landmarks. We introduce two key innovations: (1) a
scalable data annotation pipeline to automatically curate a large-scale dataset of architectural
symmetries, ArchSym, from SfM reconstructions by leveraging cross-view image matching; and building
on the dataset, (2) a single-view symmetry detector that accurately localizes symmetries in 3D by
parameterizing them as signed distance maps defined relative to predicted scene geometry. We
validate our symmetry annotation pipeline against geometry-based alternatives and demonstrate that
our symmetry detector significantly outperforms state-of-the-art baselines on our new benchmark.

