---
doc_type: short
full_text: sources/1347 - SpaceMind - Camera-Guided Modality Fusion for Spatial Reasoning in Vision-Language Models.md
---

# 1347. SpaceMind: Camera-Guided Modality Fusion for Spatial Reasoning in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpaceMind: Camera-Guided Modality Fusion for Spatial Reasoning in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_SpaceMind_Camera-Guided_Modality_Fusion_for_Spatial_Reasoning_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_SpaceMind_Camera-Guided_Modality_Fusion_for_Spatial_Reasoning_in_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (VLMs) show strong multimodal understanding but still struggle with 3D
spatial reasoning, such as distance estimation, size comparison, and cross-view consistency.
Existing 3D-aware methods either depend on auxiliary 3D information or enhance RGB-only VLMs with
geometry encoders through shallow feature fusion. We propose SpaceMind, a multimodal large language
model trained on SpaceMind-700K for spatial reasoning from RGB inputs. The model adopts a
dual-encoder architecture integrating VGGT as a spatial understanding encoder and InternViT as a 2D
visual encoder. The key idea is to treat the camera representation as an active guiding modality
rather than passive metadata. Specifically, SpaceMind introduces a lightweight Camera-Guided
Modality Fusion module before the language model to replace shallow fusion. It applies
camera-conditioned biasing to spatial tokens, assigns query-independent weights reflecting their
geometric importance, and uses the camera embedding to gate the fused representation. Empirically,
SpaceMind establishes new state-of-the-art results on VSI-Bench, SQA3D and SPBench, surpassing both
open and proprietary systems on VSI-Bench and SPBench by large margins and achieving
state-of-the-art performance on SQA3D. These results demonstrate that camera-guided modality fusion
is an effective and practical inductive bias for equipping VLMs with genuinely spatially grounded
intelligence. We will release code and model checkpoints to support future research.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1347 - SpaceMind - Camera-Guided Modality Fusion for Spatial Reasoning in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Ruosen, Zhang, Zhikang, Xu, Jialei, Chang, Jiahao, Chen, Dong, Li, Lingyun, Sun, Weijian, Wei, Zizhuang

