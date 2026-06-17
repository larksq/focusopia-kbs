---
doc_type: short
full_text: sources/3660 - SECOS - Semantic Capture for Rigorous Classification in Open-World Semi-Supervised Learning.md
---

# 3660. SECOS: Semantic Capture for Rigorous Classification in Open-World Semi-Supervised Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SECOS: Semantic Capture for Rigorous Classification in Open-World Semi-Supervised Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_SECOS_Semantic_Capture_for_Rigorous_Classification_in_Open-World_Semi-Supervised_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_SECOS_Semantic_Capture_for_Rigorous_Classification_in_Open-World_Semi-Supervised_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

In open-world semi-supervised learning (OWSSL), a model learns from labeled data and unlabeled data
containing both known and novel classes. In practical OWSSL applications, models are expected to
perform rigorous classification by directly selecting the most semantically relevant label from a
candidate set for each sample. Existing OWSSL methods fail to achieve this because novel samples are
trained without explicit supervision, and these methods lack mechanisms to extract latent semantic
information, resulting in predicted labels that have no semantic correspondence to candidate textual
labels. To address this, we introduce SEmantic Capture for Open-world Semi-supervised learning
(SECOS), which directly predicts textual labels from the candidate set without post-processing,
meeting the requirements of practical OWSSL applications. SECOS leverages external knowledge to
extract and align semantic representations across modalities for both known and novel classes,
providing explicit supervisory signals for training novel classes. Extensive experiments demonstrate
that even when existing OWSSL methods are evaluated under the more lenient post-hoc matching
setting, SECOS still surpasses them by up to 5.4% without such assistance, highlighting its superior
effectiveness. Code is available at https://github.com/ganchi-huanggua/OSSL-Classification.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/3660 - SECOS - Semantic Capture for Rigorous Classification in Open-World Semi-Supervised Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Hezhao, Yang, Jiacheng, Gao, Junlong, Li, Mengke, Zhang, Yiqun, Gowda, Shreyank N, Lu, Yang

