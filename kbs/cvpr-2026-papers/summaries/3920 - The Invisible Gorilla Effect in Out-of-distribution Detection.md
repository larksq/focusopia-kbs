---
doc_type: short
full_text: sources/3920 - The Invisible Gorilla Effect in Out-of-distribution Detection.md
---

# 3920. The Invisible Gorilla Effect in Out-of-distribution Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Invisible Gorilla Effect in Out-of-distribution Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Anthony_The_Invisible_Gorilla_Effect_in_Out-of-distribution_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Anthony_The_Invisible_Gorilla_Effect_in_Out-of-distribution_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep Neural Networks achieve high performance in vision tasks by learning features from regions of
interest (ROI) within images, but their performance degrades when deployed on out-of-distribution
(OOD) data that differs from training data. This challenge has led to OOD detection methods that aim
to identify and reject unreliable predictions. Although prior work shows that OOD detection
performance varies by artefact type, the underlying causes remain underexplored. To this end, we
identify a previously unreported bias in OOD detection: for hard-to-detect artefacts (near-OOD),
detection performance typically improves when the artefact shares visual similarity (e.g. colour)
with the model's ROI and drops when it does not - a phenomenon we term the Invisible Gorilla Effect.
For example, in a skin lesion classifier with red lesion ROI, we show the method Mahalanobis Score
achieves a 31.5% higher AUROC when detecting OOD red ink (similar to ROI) compared to black ink
(dissimilar) annotations. We annotated artefacts by colour in 11,355 images from three public
datasets (e.g. ISIC) and generated colour-swapped counterfactuals to rule out dataset bias. We then
evaluated 40 OOD methods across 7 benchmarks and found significant performance drops for most
methods when artefacts differed from the ROI. Our findings highlight an overlooked failure mode in
OOD detection and provide guidance for more robust detectors. Code and annotations available at
https://github.com/HarryAnthony/Invisible_Gorilla_Effect.

## Key concepts

- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/3920 - The Invisible Gorilla Effect in Out-of-distribution Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Anthony, Harry, Liang, Ziyun, Warr, Hermione, Kamnitsas, Konstantinos

