---
doc_type: source
venue: CVPR 2026
paper_index: 2501
---

# 2501. JarvisEvo: Towards a Self-Evolving Photo Editing Agent with Synergistic Editor-Evaluator Optimization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_JarvisEvo_Towards_a_Self-Evolving_Photo_Editing_Agent_with_Synergistic_Editor-Evaluator_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_JarvisEvo_Towards_a_Self-Evolving_Photo_Editing_Agent_with_Synergistic_Editor-Evaluator_CVPR_2026_paper.pdf
- Authors: Lin, Yunlong, Wang, Linqing, Lin, Kunjie, Lin, Zixu, Gong, Kaixiong, Li, Wenbo, Lin, Bin, Li, Zhenxi, Zhang, Shiyi, Peng, Yuyang, Dai, Wenxun, Ding, Xinghao, Wang, Chunyu, Lu, Qinglin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2501 - JarvisEvo - Towards a Self-Evolving Photo Editing Agent with Synergistic Editor-Evaluator Optimization]]

## Concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]

## Abstract

Agent-based editing models have substantially advanced interactive experiences, processing quality,
and creative flexibility. However, two critical challenges persist: (1) instruction
hallucination--text-only chain-of-thought (CoT) reasoning cannot fully prevent factual errors due to
inherent information bottlenecks; (2) reward hacking--dynamic policy optimization against static
reward models allows agents to exploit flaws in reward functions. To address these issues, we
propose JarvisEvo, a unified image editing agent that emulates an expert human designer by
iteratively editing, selecting appropriate tools, evaluating results, and reflecting on its own
decisions to refine outcomes. JarvisEvo offers three key advantages: (1) an interleaved multimodal
chain-of-thought (iMCoT) reasoning mechanism that enhances instruction following and editing
quality; (2) a synergistic editor-evaluator policy optimization (SEPO) framework that enables
self-improvement without external rewards, effectively mitigating reward hacking; and (3) support
for both preservative and generative editing through seamless integration of Adobe Lightroom and
Qwen-Image-Edit tools. On ArtEdit-Bench, JarvisEvo outperforms Nano-Banana by an average of 18.95%
on preservative editing metrics, including a substantial 44.96% improvement in pixel-level content
fidelity, while maintaining competitive performance in generative editing tasks.

