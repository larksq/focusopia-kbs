---
doc_type: short
full_text: sources/3414 - LEMON - A Large Endoscopic MONocular Dataset and Foundation Model for Perception in Surgical Settings.md
---

# 3414. LEMON: A Large Endoscopic MONocular Dataset and Foundation Model for Perception in Surgical Settings

**Source type:** CVPR 2026 accepted paper
**Paper title:** LEMON: A Large Endoscopic MONocular Dataset and Foundation Model for Perception in Surgical Settings
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Che_LEMON_A_Large_Endoscopic_MONocular_Dataset_and_Foundation_Model_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Che_LEMON_A_Large_Endoscopic_MONocular_Dataset_and_Foundation_Model_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Traditional open-access datasets focusing on surgical procedures are often limited by their small
size, typically consisting of fewer than 100 videos and less than 30 hours of footage, which leads
to poor model generalization. To address this data limitation, a new dataset called LEMON has been
compiled using a novel aggregation pipeline that collects high-resolution videos from online
sources. Featuring an extensive collection of over 4K surgical videos totaling 938 hours (85 million
frames) of high-quality footage across multiple procedure types, LEMON offers a comprehensive
resource surpassing existing alternatives in size and scope, including two novel downstream tasks.
To demonstrate the effectiveness of this diverse dataset, we introduce LemonFM, a foundation model
pretrained on LEMON using a novel self-supervised augmented knowledge distillation approach. LemonFM
consistently outperforms existing surgical foundation models across four downstream tasks and six
datasets, achieving significant gains in surgical phase recognition (+9.5pp, +9.4pp, and +8.4pp in
Jaccard on AutoLaparo, M2CAI16, and Cholec80), surgical action recognition (+4.4pp in mAP on
CholecT50), surgical tool presence detection (+5.3pp and +10.2pp in mAP on Cholec80 and GraSP), and
surgical semantic segmentation (+10.3pp in mDice on CholecSeg8k). LEMON and LemonFM will serve as
foundational resources for the research community and industry, accelerating progress in developing
autonomous robotic surgery systems and ultimately contributing to safer and more accessible surgical
care worldwide. Dataset, code, and models are publicly available at
https://github.com/visurg-ai/LEMON.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3414 - LEMON - A Large Endoscopic MONocular Dataset and Foundation Model for Perception in Surgical Settings]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Che, Chengan, Wang, Chao, Vercauteren, Tom, Tsoka, Sophia, Garcia-Peraza-Herrera, Luis C.

