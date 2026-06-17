---
doc_type: short
full_text: sources/1589 - LottieGPT - Tokenizing Vector Animation for Autoregressive Generation.md
---

# 1589. LottieGPT: Tokenizing Vector Animation for Autoregressive Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** LottieGPT: Tokenizing Vector Animation for Autoregressive Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_LottieGPT_Tokenizing_Vector_Animation_for_Autoregressive_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_LottieGPT_Tokenizing_Vector_Animation_for_Autoregressive_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite rapid progress in video generation, existing models are incapable of producing vector
animation, a dominant and highly expressive form of multimedia on the Internet. Vector animations
offer resolution-independence, compactness, semantic structure, and editable parametric motion
representations, yet current generative models operate exclusively in raster space and thus cannot
synthesize them. Meanwhile, recent advances in large multimodal models demonstrate strong
capabilities in generating structured data such as slides , 3D meshes , LEGO sequences , and indoor
layouts , suggesting that native vector animation generation may be achievable. In this work, we
present the first framework for tokenizing and autoregressively generating vector animations. We
adopt Lottie, a widely deployed JSON-based animation standard, and design a tailored Lottie
Tokenizer that encodes layered geometric primitives, transforms, and keyframe-based motion into a
compact and semantically aligned token sequence. To support large-scale training, we also construct
LottieAnimation-660K, the largest and most diverse vector animation dataset to date, consisting of
660k real-world Lottie animation and 15M static Lottie image files curated from broad Internet
sources. Building upon these components, we finetune Qwen-VL to create LottieGPT, a native
multimodal model capable of generating coherent, editable vector animations directly from natural
language or visual prompts. Experiments show that our tokenizer dramatically reduces sequence length
while preserving structural fidelity, enabling effective autoregressive learning of dynamic vector
content. LottieGPT exhibits strong generalization across diverse animation styles and outperforms
previous state-of-the-art models on SVG generation (a special case of single-frame vector
animation).

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1589 - LottieGPT - Tokenizing Vector Animation for Autoregressive Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Junhao, Gao, Kejun, Cui, Yuehan, Sun, Mingze, Chen, Mingjin, Wang, Shaohui, Long, Xiaoxiao, Ma, Fei, Tian, Qi, Zhao, Hao, Huang, Ruqi

