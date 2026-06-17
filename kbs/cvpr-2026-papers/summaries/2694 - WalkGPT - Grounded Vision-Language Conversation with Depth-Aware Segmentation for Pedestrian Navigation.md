---
doc_type: short
full_text: sources/2694 - WalkGPT - Grounded Vision-Language Conversation with Depth-Aware Segmentation for Pedestrian Navigation.md
---

# 2694. WalkGPT: Grounded Vision-Language Conversation with Depth-Aware Segmentation for Pedestrian Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** WalkGPT: Grounded Vision-Language Conversation with Depth-Aware Segmentation for Pedestrian Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ibn_Sultan_WalkGPT_Grounded_Vision-Language_Conversation_with_Depth-Aware_Segmentation_for_Pedestrian_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ibn_Sultan_WalkGPT_Grounded_Vision-Language_Conversation_with_Depth-Aware_Segmentation_for_Pedestrian_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Ensuring accessible pedestrian navigation requires reasoning about both semantic and spatial aspects
of complex urban scenes, a challenge that existing Large Vision-Language Models (LVLMs) struggle to
meet. Although these models can describe visual content, their lack of explicit grounding leads to
object hallucinations and unreliable depth reasoning, limiting their usefulness for accessibility
guidance. We introduce WalkGPT, a pixel-grounded LVLM for the new task of Grounded Navigation Guide,
unifying language reasoning and segmentation within a single architecture for depth-aware
accessibility guidance. Given a pedestrian-view image and a navigation query, WalkGPT generates a
conversational response with segmentation masks that delineate accessible and harmful features along
with relative depth estimation. The model incorporates a Multi-Scale Query Projector (MSQP) that
shapes the final image tokens by aggregating them along text tokens across spatial hierarchies, and
a Calibrated Text Projector (CTP), guided by a Region Alignment Loss, that maps language embeddings
into segmentation-aware representations. These components enable fine-grained grounding and depth
inference without user-provided cues or anchor points, allowing the model to generate complete and
realistic navigation guidance. We also introduce PAVE, a large-scale benchmark of 41k
pedestrian-view images paired with accessibility-aware questions and depth-grounded answers.
Experiments show that WalkGPT achieves strong grounded reasoning and segmentation performance. The
source code and dataset are available on the project website.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2694 - WalkGPT - Grounded Vision-Language Conversation with Depth-Aware Segmentation for Pedestrian Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ibn Sultan, Rafi, Zhu, Hui, Zhou, Xiangyu, Li, Chengyin, Khanduri, Prashant, Brocanelli, Marco, Zhu, Dongxiao

