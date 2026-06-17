---
doc_type: short
full_text: sources/1276 - Love Me, Love My Label - Rethinking the Role of Labels in Prompt Retrieval for Visual In-Context Learning.md
---

# 1276. Love Me, Love My Label: Rethinking the Role of Labels in Prompt Retrieval for Visual In-Context Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Love Me, Love My Label: Rethinking the Role of Labels in Prompt Retrieval for Visual In-Context Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Love_Me_Love_My_Label_Rethinking_the_Role_of_Labels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Love_Me_Love_My_Label_Rethinking_the_Role_of_Labels_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual in-context learning (VICL) enables visual foundation models to handle multiple tasks by
steering them with demonstrative prompts. The choice of such prompts largely influences VICL
performance, standing out as a key challenge. Prior work has made substantial progress on prompt
retrieval and reranking strategies, but mainly focuses on prompt images while overlooking labels. We
reveal these approaches sometimes get visually similar but label-inconsistent prompts, which
potentially degrade VICL performance. On the other hand, higher label consistency between query and
prompts preferably indicates stronger VICL results. Motivated by these findings, we develop a
framework named LaPR (Label-aware Prompt Retrieval), which highlights the role of labels in prompt
selection. Our framework first designs an image-label joint representation for prompts to
incorporate label cues explicitly. Besides, to handle unavailable query labels at test time, we
introduce a mixture-of-expert mechanism to the dual encoders with query-adaptive routing. Each
expert is expected to capture a specific label mode, while the router infers query-adaptive mixture
weights and helps to learn label-aware representation. We carefully design alternative optimization
for experts and router, with a VICL performance-guided contrastive loss and a label-guided
contrastive loss, respectively. Extensive experiments show promising and consistent improvement of
LaPR on in-context segmentation, detection, and colorization tasks. Moreover, LaPR generalizes well
across feature extractors and cross-fold scenarios, suggesting the importance of label utilization
in prompt retrieval for VICL. Code is available at https://github.com/luotc-why/CVPR26-LaPR.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1276 - Love Me, Love My Label - Rethinking the Role of Labels in Prompt Retrieval for Visual In-Context Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Tianci, Pan, Haohao, Wang, Jinpeng, Lian, Niu, Chen, Xinrui, Chen, Bin, Xia, Shu-Tao, Yuan, Chun

