---
doc_type: short
full_text: sources/1772 - Deep Feature Deformation Weights.md
---

# 1772. Deep Feature Deformation Weights

**Source type:** CVPR 2026 accepted paper
**Paper title:** Deep Feature Deformation Weights
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Deep_Feature_Deformation_Weights_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Deep_Feature_Deformation_Weights_CVPR_2026_paper.pdf

## Abstract-backed summary

Handle-based mesh deformation is a classic paradigm in computer graphics which enables intuitive
edits from sparse controls. Classical techniques are fast and precise, but require users to know
ideal handle placement apriori, which can be unintuitive and inconsistent. Handle sets cannot be
adjusted easily, as weights are typically optimized through energies defined by the handles. Modern
data-driven methods, on the other hand, provide semantic edits but sacrifice fine-grained control
and speed. We propose a technique that achieves the best of both worlds: deep feature proximity
yields smooth, visual-aware deformation weights with no additional regularization. Importantly,
these weights are computed in real-time for any surface point, unlike prior methods which require
expensive optimization. We introduce barycentric feature distillation, an improved feature
distillation pipeline which leverages the full visual signal from shape renders to make distillation
complexity robust to mesh resolution. This enables high resolution meshes to be processed in minutes
versus potentially hours for prior methods. We preserve and extend classical properties through
feature space constraints and locality weighting. Our field representation enables automatic visual
symmetry detection, which we use to produce symmetry-preserving deformations. We show a
proof-of-concept application which can produce deformations for meshes up to 1 million faces in
real-time on a consumer-grade machine. Project page at https://threedle.github.io/dfd.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/human-motion-generation|Human Motion Generation]]

## Source note

- [[sources/1772 - Deep Feature Deformation Weights]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Richard, Lang, Itai, Hanocka, Rana

