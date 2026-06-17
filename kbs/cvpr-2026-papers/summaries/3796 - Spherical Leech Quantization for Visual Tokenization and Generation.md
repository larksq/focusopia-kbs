---
doc_type: short
full_text: sources/3796 - Spherical Leech Quantization for Visual Tokenization and Generation.md
---

# 3796. Spherical Leech Quantization for Visual Tokenization and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spherical Leech Quantization for Visual Tokenization and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Spherical_Leech_Quantization_for_Visual_Tokenization_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Spherical_Leech_Quantization_for_Visual_Tokenization_and_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Lookup-free quantization has received much attention due to its efficiency on parameters and
scalability to a large codebook. In this paper, we present a unified formulation of different
non-parametric quantization methods through the lens of lattice coding. The geometry of lattice
codes explains the necessity of auxiliary loss terms when training auto-encoders with certain
existing lookup-free quantization variants such as BSQ. As a step forward, we explore a few possible
candidates, including random lattices, generalized Fibonacci lattices, and densest sphere packing
lattices. Among all, we find the Leech lattice-based quantization method, which is dubbed as
Spherical Leech Quantization (\Lambda_ 24 -SQ), leads to both a simplified training recipe and an
improved reconstruction-compression tradeoff thanks to its high symmetry and even distribution on
the hypersphere. In image tokenization and compression tasks, this quantization approach achieves
better reconstruction quality across all metrics than BSQ, the best prior art, while consuming
slightly fewer bits. The improvement also extends to state-of-the-art auto-regressive image
generation frameworks.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/3796 - Spherical Leech Quantization for Visual Tokenization and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yue, Jiang, Hanwen, Xu, Zhenlin, Yang, Chutong, Adeli, Ehsan, Kraehenbuehl, Philipp

