---
doc_type: short
full_text: sources/3655 - Divide, Conquer, and Aggregate - Asymmetric Experts for Class-Imbalanced Semi-Supervised Medical Image Segmentation.md
---

# 3655. Divide, Conquer, and Aggregate: Asymmetric Experts for Class-Imbalanced Semi-Supervised Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Divide, Conquer, and Aggregate: Asymmetric Experts for Class-Imbalanced Semi-Supervised Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Divide_Conquer_and_Aggregate_Asymmetric_Experts_for_Class-Imbalanced_Semi-Supervised_Medical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Divide_Conquer_and_Aggregate_Asymmetric_Experts_for_Class-Imbalanced_Semi-Supervised_Medical_CVPR_2026_paper.pdf

## Abstract-backed summary

Semi-supervised medical image segmentation (SSMIS) aims to alleviate annotation scarcity, but
general methods, often developed on few-class datasets, suffer performance degradation in
class-imbalanced multi-organ scenarios. Existing class-imbalanced SSMIS methods also struggle, as
their single-decoder architecture is forced to handle vastly different scales with shared
parameters. This process is easily dominated by majority classes, fundamentally limiting tail-class
segmentation capability. To address this, we propose a "Divide, Conquer, and Aggregate" (DCA)
framework, featuring a unified encoder, three expert decoders, and an aggregation decoder. First, we
Divide by applying a Logarithmic Gap Analysis to statically partition foreground classes into stable
Head, Medium, and Tail sets, which aligns with anatomical priors. Then, we Conquer by training the
three architecturally asymmetric experts independently using a label-split strategy. This
fundamentally alleviates the burden on a single decoder. The experts' predictions on unlabeled data
are fused via logit stitching to generate high-quality pseudo-labels. Finally, we Aggregate using an
aggregation decoder with a Dynamic Feature Aggregation Module (DFAM), which dynamically fuses priors
from all three experts to achieve unbiased predictions and fully leverage unlabeled data.
Experiments demonstrate that our DCA framework significantly outperforms state-of-the-art general
and class-imbalanced SSMIS methods.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3655 - Divide, Conquer, and Aggregate - Asymmetric Experts for Class-Imbalanced Semi-Supervised Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yajun

