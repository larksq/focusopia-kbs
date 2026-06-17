---
doc_type: source
venue: CVPR 2026
paper_index: 1256
---

# 1256. CLiViS: Unleashing Cognitive Map through Linguistic-Visual Synergy for Embodied Visual Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CLiViS_Unleashing_Cognitive_Map_through_Linguistic-Visual_Synergy_for_Embodied_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CLiViS_Unleashing_Cognitive_Map_through_Linguistic-Visual_Synergy_for_Embodied_Visual_CVPR_2026_paper.pdf
- Authors: Li, Kailing, Xu, Qi'ao, Qian, Tianwen, Fu, Yuqian, Jiao, Yang, Wang, Xiaoling
- Local PDF: not downloaded

## Linked summary

- [[summaries/1256 - CLiViS - Unleashing Cognitive Map through Linguistic-Visual Synergy for Embodied Visual Reasoning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Embodied Visual Reasoning (EVR) seeks to follow complex, free-form instructions based on egocentric
video, enabling semantic understanding and spatiotemporal reasoning in dynamic environments. Despite
its promising potential, EVR encounters significant challenges stemming from the diversity of
complex instructions and the intricate spatiotemporal dynamics in long-term egocentric videos. Prior
solutions either employ Large Language Models (LLMs) over static video captions, which often omit
critical visual details, or rely on end-to-end Vision-Language Models (VLMs) that struggle with
stepwise compositional reasoning. Considering the complementary strengths of LLMs in reasoning and
VLMs in perception, we propose CLiViS. It is a novel training-free framework that leverages LLMs for
high-level task planning and orchestrates VLM-driven open-world visual perception to iteratively
update the scene context. Building on this synergy, the core of CLiViS is a dynamic Cognitive Map
that evolves throughout the reasoning process. This map constructs a structured representation of
the embodied scene, bridging low-level perception and high-level reasoning. Extensive experiments
across multiple benchmarks demonstrate the effectiveness and generality of CLiViS, especially in
handling long-term visual dependencies. Code is available at https://github.com/Teacher-Tom/CLiViS.

