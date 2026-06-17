---
doc_type: source
venue: CVPR 2026
paper_index: 3830
---

# 3830. NitroGen: An Open Foundation Model for Generalist Gaming Agents

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Magne_NitroGen_An_Open_Foundation_Model_for_Generalist_Gaming_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Magne_NitroGen_An_Open_Foundation_Model_for_Generalist_Gaming_Agents_CVPR_2026_paper.pdf
- Authors: Magne, Loïc, Awadalla, Anas, Wang, Guanzhi, Xu, Yinzhen, Belofsky, Joshua, Hu, Fengyuan, Kim, Joohwan, Schmidt, Ludwig, Gkioxari, Georgia, Kautz, Jan, Yue, Yisong, Choi, Yejin, Zhu, Yuke, Fan, Linxi
- Local PDF: not downloaded

## Linked summary

- [[summaries/3830 - NitroGen - An Open Foundation Model for Generalist Gaming Agents]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

We introduce NitroGen, a vision-action foundation model for generalist gaming agents that is trained
on 40,000 hours of gameplay videos across more than 1,000 games. We scale embodied agents through
three key ingredients: 1) an internet-scale video-action dataset constructed by automatically
extracting player actions from publicly available gameplay videos, 2) a multi-game benchmark
environment that can measure cross-game generalization, and 3) a unified vision-action model trained
with large-scale behavior cloning. NitroGen exhibits competence across diverse domains, including
combat encounters in 3D action games, high-precision control in 2D platformers, and exploration in
procedurally generated worlds. When fine-tuned, pre-training transfers effectively to unseen games,
achieving up to 52% relative improvement in task success rates over models trained from scratch. We
release the dataset, evaluation suite, and model weights to advance research on generalist embodied
agents.

