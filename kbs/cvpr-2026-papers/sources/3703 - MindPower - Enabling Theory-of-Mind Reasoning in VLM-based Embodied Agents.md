---
doc_type: source
venue: CVPR 2026
paper_index: 3703
---

# 3703. MindPower: Enabling Theory-of-Mind Reasoning in VLM-based Embodied Agents

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MindPower_Enabling_Theory-of-Mind_Reasoning_in_VLM-based_Embodied_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MindPower_Enabling_Theory-of-Mind_Reasoning_in_VLM-based_Embodied_Agents_CVPR_2026_paper.pdf
- Authors: Zhang, Ruoxuan, Zheng, Qiyun, Zhou, Zhiyu, Liao, Ziqi, Wu, Siyu, Jiang-Lin, Jian-Yu, Wen, Bin, Xie, Hongxia, Fu, Jianlong, Cheng, Wen-Huang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3703 - MindPower - Enabling Theory-of-Mind Reasoning in VLM-based Embodied Agents]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Theory of Mind (ToM) refers to the ability to infer others' mental states, such as beliefs, desires,
and intentions. Current vision-language embodied agents lack ToM-based decision-making, and existing
benchmarks focus solely on human mental states while ignoring the agent's own perspective, hindering
coherent decision and action generation. To address this, we propose MindPower, a Robot-Centric
framework integrating Perception, Mental Reasoning, Decision Making and Action. Given multimodal
inputs, MindPower first perceives the environment and human states, then performs ToM Reasoning to
model both self and others, and finally generates decisions and actions guided by inferred mental
states. Furthermore, we introduce Mind-Reward, a novel optimization objective that encourages VLMs
to produce consistent ToM Reasoning and behavior. Our model outperforms GPT-4o by 12.77% in decision
making and 12.49% in action generation. Project page: https://zhangdaxia22.github.io/MindPower/.

