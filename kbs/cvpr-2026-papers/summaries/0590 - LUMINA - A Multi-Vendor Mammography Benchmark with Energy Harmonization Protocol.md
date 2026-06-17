---
doc_type: short
full_text: sources/0590 - LUMINA - A Multi-Vendor Mammography Benchmark with Energy Harmonization Protocol.md
---

# 0590. LUMINA: A Multi-Vendor Mammography Benchmark with Energy Harmonization Protocol

**Source type:** CVPR 2026 accepted paper
**Paper title:** LUMINA: A Multi-Vendor Mammography Benchmark with Energy Harmonization Protocol
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_LUMINA_A_Multi-Vendor_Mammography_Benchmark_with_Energy_Harmonization_Protocol_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_LUMINA_A_Multi-Vendor_Mammography_Benchmark_with_Energy_Harmonization_Protocol_CVPR_2026_paper.pdf

## Abstract-backed summary

Publicly available full-field digital mammography (FFDM) datasets remain limited in size, clinical
annotations, and vendor diversity, hindering the development of robust models. We introduce LUMINA,
a curated, multi-vendor FFDM dataset that explicitly encodes acquisition energy and vendor metadata
to capture clinically relevant appearance variations often overlooked in existing benchmarks. This
dataset contains 1824 images from 468 patients (960 benign, 864 malignant), with pathology-confirmed
labels, BI-RADS assessments, and breast-density annotations. LUMINA spans six acquisition systems
and includes both high- and low-energy imaging styles, enabling systematic analysis of vendor- and
energy-induced domain shifts. To address these variations, we propose a foreground-only pixel-space
alignment method ("energy harmonization") that maps images to a low-energy reference while
preserving lesion morphology. We benchmark CNN and transformer models on three clinically relevant
tasks: diagnosis (benign vs. malignant), BI-RADS classification, and density estimation. Two-view
models consistently outperform single-view models. EfficientNet-B0 achieves an AUC of 93.54% for
diagnosis, while Swin-T achieves the best macro-AUC of 89.43% for density prediction. Harmonization
improves performance across architectures and produces more localized Grad-CAM responses. Overall,
LUMINA provides (1) a vendor-diverse benchmark and (2) a model-agnostic harmonization framework for
reliable and deployable mammography AI.

## Key concepts

- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0590 - LUMINA - A Multi-Vendor Mammography Benchmark with Energy Harmonization Protocol]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Hongyi, Durak, Gorkem, Aktas, Halil Ertugrul, Bejar, Andrea M., Tutun, Baver, Uysal, Emre, Bulbul, Ezgi, Dogan, Mehmet Fatih, Erok, Berrin, Yildirim, Berna Akkus, Erturk, Sukru Mehmet, Bagci, Ulas

