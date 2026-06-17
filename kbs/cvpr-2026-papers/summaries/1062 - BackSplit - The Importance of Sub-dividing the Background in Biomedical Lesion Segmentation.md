---
doc_type: short
full_text: sources/1062 - BackSplit - The Importance of Sub-dividing the Background in Biomedical Lesion Segmentation.md
---

# 1062. BackSplit: The Importance of Sub-dividing the Background in Biomedical Lesion Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BackSplit: The Importance of Sub-dividing the Background in Biomedical Lesion Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Saluja_BackSplit_The_Importance_of_Sub-dividing_the_Background_in_Biomedical_Lesion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Saluja_BackSplit_The_Importance_of_Sub-dividing_the_Background_in_Biomedical_Lesion_CVPR_2026_paper.pdf

## Abstract-backed summary

Segmenting small lesions in medical images remains notoriously difficult. Most prior work tackles
this challenge by either designing better architectures, loss functions, or data augmentation
schemes; and collecting more labeled data. We take a different view, arguing that part of the
problem lies in how the background is modeled. Common lesion segmentation collapses all non-lesion
pixels into a single "background" class, ignoring the rich anatomical context in which lesions
appear. In reality, the background is highly heterogeneous--composed of tissues, organs, and other
structures that can now be labeled manually or inferred automatically using existing segmentation
models.In this paper, we argue that training with fine-grained labels that sub-divide the background
class, which we call BackSplit, is a simple yet powerful paradigm that can offer a significant
performance boost without increasing inference costs. From an information theoretic standpoint, we
prove that BackSplit increases the expected Fisher Information relative to conventional binary
training, leading to tighter asymptotic bounds and more stable optimization. With extensive
experiments across multiple datasets and architectures, we empirically show that BackSplit
consistently boosts small-lesion segmentation performance, even when auxiliary labels are generated
automatically using pretrained segmentation models. Additionally, we demonstrate that auxiliary
labels derived from interactive segmentation frameworks exhibit the same beneficial effect,
demonstrating its robustness, simplicity, and broad applicability.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1062 - BackSplit - The Importance of Sub-dividing the Background in Biomedical Lesion Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Saluja, Rachit, Cihangir, Asli, Deng, Ruining, Paetzold, Johannes C., Liu, Fengbei, Sabuncu, Mert R.

