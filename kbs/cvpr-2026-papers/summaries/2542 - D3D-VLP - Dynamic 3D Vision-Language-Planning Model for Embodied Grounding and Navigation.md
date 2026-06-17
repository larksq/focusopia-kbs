---
doc_type: short
full_text: sources/2542 - D3D-VLP - Dynamic 3D Vision-Language-Planning Model for Embodied Grounding and Navigation.md
---

# 2542. D3D-VLP: Dynamic 3D Vision-Language-Planning Model for Embodied Grounding and Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** D3D-VLP: Dynamic 3D Vision-Language-Planning Model for Embodied Grounding and Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_D3D-VLP_Dynamic_3D_Vision-Language-Planning_Model_for_Embodied_Grounding_and_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_D3D-VLP_Dynamic_3D_Vision-Language-Planning_Model_for_Embodied_Grounding_and_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Embodied agents face a critical dilemma that end-to-end models lack interpretability and explicit 3D
reasoning, while modular systems ignore cross-component interdependencies and synergies. To bridge
this gap, we propose the Dynamic 3D Vision-Language-Planning Model (D3D-VLP). Our model introduces
two key innovations: 1) A Dynamic 3D Chain-of-Thought (3D CoT) that unifies planning, grounding,
navigation, and question answering within a single 3D-VLM and CoT pipeline; 2) A Synergistic
Learning from Fragmented Supervision (SLFS) strategy, which uses a masked autoregressive loss to
learn from massive and partially-annotated hybrid data. This allows different CoT components to
mutually reinforce and implicitly supervise each other. To this end, we construct a large-scale
dataset with 10M hybrid samples from 5K real scans and 20K synthetic scenes that are compatible with
online learning methods such as RL and DAgger. Our D3D-VLP achieves state-of-the-art results on
multiple benchmarks, including Vision-and-Language Navigation (R2R-CE, REVERIE-CE, NavRAG-CE),
Object-goal Navigation (HM3D-OVON), and Task-oriented Sequential Grounding and Navigation (SG3D).
Real-world mobile manipulation experiments further validate the effectiveness.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/2542 - D3D-VLP - Dynamic 3D Vision-Language-Planning Model for Embodied Grounding and Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zihan, Lee, Seungjun, Dai, Guangzhao, Lee, Gim Hee

