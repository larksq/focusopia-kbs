---
doc_type: short
full_text: sources/1863 - WeDetect - Fast Open-Vocabulary Object Detection as Retrieval.md
---

# 1863. WeDetect: Fast Open-Vocabulary Object Detection as Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** WeDetect: Fast Open-Vocabulary Object Detection as Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_WeDetect_Fast_Open-Vocabulary_Object_Detection_as_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_WeDetect_Fast_Open-Vocabulary_Object_Detection_as_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary object detection aims to detect arbitrary classes via text prompts. Methods without
cross-modal fusion layers (non-fusion) offer faster inference by treating recognition as a retrieval
problem, i.e., matching regions to text queries in a shared embedding space. In this work, we fully
explore this retrieval philosophy and demonstrate its unique advantages in efficiency and
versatility through a model family named WeDetect: (1) State-of-the-art performance. WeDetect is a
real-time detector with a dual-tower architecture. We show that, with well-curated data and full
training, the non-fusion WeDetect surpasses other fusion models and establishes a strong
open-vocabulary foundation. (2) Fast backtrack of historical data. WeDetect-Uni is a universal
proposal generator based on WeDetect. We freeze the entire detector and only finetune an objectness
prompt to retrieve generic object proposals across categories. Importantly, the proposal embeddings
are class-specific and enable a new application, object retrieval, supporting retrieval objects in
historical data. (3) Integration with LMMs for referring expression comprehension (REC). We further
propose WeDetect-Ref, an LMM-based object classifier to handle complex referring expressions, which
retrieves target objects from the proposal list extracted by WeDetect-Uni. It discards next-token
prediction and classifies objects in a single forward pass. Together, the WeDetect family unifies
detection, proposal generation, object retrieval, and REC under a coherent retrieval framework,
achieving state-of-the-art performance across 15 benchmarks with high inference efficiency. We will
open-source all models.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/1863 - WeDetect - Fast Open-Vocabulary Object Detection as Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Shenghao, Su, Yukun, Rao, Fengyun, LYU, Jing, Xie, Xiaohua, Zheng, Wei-Shi

