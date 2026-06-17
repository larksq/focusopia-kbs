---
doc_type: short
full_text: sources/0721 - MDS-VQA - Model-Informed Data Selection for Video Quality Assessment.md
---

# 0721. MDS-VQA: Model-Informed Data Selection for Video Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** MDS-VQA: Model-Informed Data Selection for Video Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_MDS-VQA_Model-Informed_Data_Selection_for_Video_Quality_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_MDS-VQA_Model-Informed_Data_Selection_for_Video_Quality_Assessment_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning-based video quality assessment (VQA) has advanced rapidly, yet progress is increasingly
constrained by a disconnect between model design and dataset curation. Model-centric approaches
often iterate on fixed benchmarks, while data-centric efforts collect new human labels without
systematically targeting the weaknesses of existing VQA models. Here, we describe MDS-VQA, a
model-informed data selection mechanism for curating unlabeled videos that are both difficult for
the base VQA model and diverse in content. Difficulty is estimated by a failure predictor trained
with a ranking objective, and diversity is measured using deep semantic video features, with a
greedy procedure balancing the two under a constrained labeling budget. Experiments across multiple
VQA datasets and models demonstrate that MDS-VQA identifies diverse, challenging samples that are
particularly informative for active fine-tuning. With only a 5% selected subset per target domain,
the fine-tuned model improves mean SRCC from 0.651 to 0.722 and achieves the top gMAD rank,
indicating strong adaptation and generalization.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0721 - MDS-VQA - Model-Informed Data Selection for Video Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zou, Jian, Xu, Xiaoyu, Wang, Zhihua, Wang, Yilin, Adsumilli, Balu, Ma, Kede

