---
doc_type: short
full_text: sources/0284 - Learning Generalizable 3D Medical Image Representations from Mask-Guided Self-Supervision.md
---

# 0284. Learning Generalizable 3D Medical Image Representations from Mask-Guided Self-Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Generalizable 3D Medical Image Representations from Mask-Guided Self-Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Learning_Generalizable_3D_Medical_Image_Representations_from_Mask-Guided_Self-Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Learning_Generalizable_3D_Medical_Image_Representations_from_Mask-Guided_Self-Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Foundation models have transformed vision and language by learning general-purpose representations
from large-scale unlabeled data, yet 3D medical imaging lacks analogous approaches. Existing
self-supervised methods rely on low-level reconstruction or contrastive objectives that fail to
capture the anatomical semantics critical for medical image analysis, limiting transfer to
downstream tasks. We present MASS (MAsk-guided Self-Supervised learning), which treats in-context
segmentation as the pretext task for learning general-purpose medical imaging representations.
MASS's key insight is that automatically generated class-agnostic masks provide sufficient
structural supervision for learning semantically rich representations. By training on thousands of
diverse mask proposals spanning anatomical structures and pathological findings, MASS learns what
semantically defines medical structures: the holistic combination of appearance, shape, spatial
context, and anatomical relationships. We demonstrate effectiveness across data regimes: from
small-scale pretraining on individual datasets (20-200 scans) to large-scale multi-modal pretraining
on 5K CT, MRI, and PET volumes, all without annotations. MASS demonstrates: (i) few-shot
segmentation on novel structures, (ii) matching full supervision with only 20-40% labeled data while
outperforming self-supervised baselines by over 20 in Dice score in low-data regimes, and (iii)
frozen-encoder classification on unseen pathologies that matches full supervised training with
thousands of samples. Mask-guided self-supervised pretraining captures broadly generalizable
knowledge, opening a path toward 3D medical imaging foundation models without expert annotations.
Code is available \href https://github.com/Stanford-AIMI/MASS here .

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/0284 - Learning Generalizable 3D Medical Image Representations from Mask-Guided Self-Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Yunhe, Zhang, Yabin, Wang, Chong, Liu, Jiaming, Varma, Maya, Delbrouck, Jean-Benoit, Chaudhari, Akshay, Langlotz, Curtis

