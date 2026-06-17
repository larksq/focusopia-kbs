---
doc_type: short
full_text: sources/2639 - From Few-way to Many-way - Rethinking Few-shot Fine-grained Image Classification.md
---

# 2639. From Few-way to Many-way: Rethinking Few-shot Fine-grained Image Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Few-way to Many-way: Rethinking Few-shot Fine-grained Image Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_From_Few-way_to_Many-way_Rethinking_Few-shot_Fine-grained_Image_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_From_Few-way_to_Many-way_Rethinking_Few-shot_Fine-grained_Image_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot fine-grained image classification (FSFG) aims to recognize novel fine-grained categories
from only a few labeled samples. Existing FSFG methods primarily focus on fine-grained feature
extraction and modeling query-support interactions within training episodes containing a small
number of classes. Relying on the episodic training strategy, these methods typically assume that
the capabilities learned on training samples can directly transfer to evaluation episodes with a few
novel classes (few-way). However, in more practical and challenging scenarios involving many novel
classes (many-way), existing approaches lack a reliable and global characterization of the feature
space, making it difficult for episodic adaptation alone to generalize effectively. In this paper,
we pioneer a theoretical analysis of novel class behavior in FSFG and derive a class discriminative
index bound. Guided by this analysis, we propose a novel SCEG method that incorporates Self and
Collaborative feature extraction as well as Episodic and Global feature space optimization.
Extensive experiments demonstrate that our method consistently and significantly outperforms
existing methods under both conventional few-way and the new many-way settings. Codes are available
at: https://github.com/Legenddddd/SCEG.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Source note

- [[sources/2639 - From Few-way to Many-way - Rethinking Few-shot Fine-grained Image Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Li-Jun, Chen, Zhen-Duo, Luo, Xin, Xu, Xin-Shun

