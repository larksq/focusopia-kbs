---
doc_type: source
venue: CVPR 2026
paper_index: 272
---

# 0272. MiniCPM-V 4.5: Cooking Efficient MLLMs via Architecture, Data, and Training Recipe

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_MiniCPM-V_4.5_Cooking_Efficient_MLLMs_via_Architecture_Data_and_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_MiniCPM-V_4.5_Cooking_Efficient_MLLMs_via_Architecture_Data_and_Training_CVPR_2026_paper.pdf
- Authors: Yu, Tianyu, Wang, Zefan, Wang, Chongyi, Huang, Fuwei, Ma, Wenshuo, He, Zhihui, Cai, Tianchi, Chen, Weize, Huang, Yuxiang, Zhao, Ranchi, Xu, Bokai, Cui, Junbo, Xu, Yingjing, Ruan, Liqing, Zhang, Luoyuan, Liu, Hanyu, Tang, Jingkun, Liu, Hongyuan, Guo, Qining, Hu, Wenhao, He, Bingxiang, Zhou, Jie, Cai, Jie, Qi, Ji, Guo, Zonghao, Chen, Chi, Zeng, Guoyang, Li, Yuxuan, Cui, Ganqu, Ding, Ning, Han, Xu, Yao, Yuan, Liu, Zhiyuan, Sun, Maosong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0272 - MiniCPM-V 4.5 - Cooking Efficient MLLMs via Architecture, Data, and Training Recipe]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Multimodal Large Language Models (MLLMs) are undergoing rapid progress and represent the frontier of
AI development. However, their training and inference efficiency have emerged as a core bottleneck
in making MLLMs more accessible and scalable. To address the challenges, we present MiniCPM-V 4.5,
an 8B parameter model designed for high efficiency and strong performance. We introduce three core
improvements in model architecture, data strategy and training method: a unified 3D-Resampler model
architecture for highly compact encoding over images and videos, a unified learning paradigm for
document knowledge and text recognition without heavy data engineering, and a hybrid reinforcement
learning strategy for proficiency in both short and long reasoning modes. Comprehensive experimental
results in OpenCompass evaluation show that MiniCPM-V 4.5 surpasses widely used proprietary models
such as GPT-4o-latest, and significantly larger open-source models such as Qwen2.5-VL 72B. Notably,
the strong performance is achieved with remarkable efficiency. For example, on the widely adopted
VideoMME benchmark, MiniCPM-V 4.5 surpasses Qwen2.5-VL 7B by +2.8, using just 46.7% GPU memory and
8.7% inference time.

