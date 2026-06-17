---
doc_type: short
full_text: sources/1955 - Parse, Search, and Confirmation - Training-Free Aerial Vision-and-Dialog Navigation with Chain-of-Thought Reasoning and Structured Spatial M.md
---

# 1955. Parse, Search, and Confirmation: Training-Free Aerial Vision-and-Dialog Navigation with Chain-of-Thought Reasoning and Structured Spatial Memory

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parse, Search, and Confirmation: Training-Free Aerial Vision-and-Dialog Navigation with Chain-of-Thought Reasoning and Structured Spatial Memory
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Parse_Search_and_Confirmation_Training-Free_Aerial_Vision-and-Dialog_Navigation_with_Chain-of-Thought_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Parse_Search_and_Confirmation_Training-Free_Aerial_Vision-and-Dialog_Navigation_with_Chain-of-Thought_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we tackle the Aerial Vision-and-Dialog Navigation (AVDN) task in the training-free
setting for resource-efficient high-altitude UAV navigation.Naively applying MLLMs leads to
unreliable navigation due to weak directional grounding and the lack of explicit spatial memory.To
address these issues, we propose PSC-AVDN, a training-free framework that tightly couples a
three-stage Parsing-Search-Confirmation reasoning pipeline with a Structured Spatial Memory
(SSM).The parsing stage uses an LLM to convert ambiguous dialogue instructions into stable geometric
directional and destination cues.A Search Chain-of-Thought (S-CoT) then performs stepwise target
exploration under high-altitude observations, and a Confirmation Chain-of-Thought (C-CoT) conducts
fine-grained verification around candidate regions to resolve visual ambiguity.Meanwhile, SSM
integrates three complementary sources of spatial cues, including multi-scale visual observation,
spatial visual memory, and structured geometric memory to provide global spatial context and
long-horizon consistency.Extensive experiments on ANDH and ANDH-Full show that PSC-AVDN establishes
new state-of-the-art performance in the training-free setting, matching or surpassing several
finetuned methods.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/1955 - Parse, Search, and Confirmation - Training-Free Aerial Vision-and-Dialog Navigation with Chain-of-Thought Reasoning and Structured Spatial M]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Yu, Li, Hongyu, Huang, Shaofei, Hui, Tianrui, Wang, Yaxiong, Cheng, Lechao, Zhong, Zhun, Liu, Si, Wang, Meng

