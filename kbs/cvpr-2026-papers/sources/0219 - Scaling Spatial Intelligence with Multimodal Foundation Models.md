---
doc_type: source
venue: CVPR 2026
paper_index: 219
---

# 0219. Scaling Spatial Intelligence with Multimodal Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Scaling_Spatial_Intelligence_with_Multimodal_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Scaling_Spatial_Intelligence_with_Multimodal_Foundation_Models_CVPR_2026_paper.pdf
- Authors: Cai, Zhongang, Wang, Ruisi, Gu, Chenyang, Pu, Fanyi, Xu, Junxiang, Wang, Yubo, Yin, Wanqi, Yang, Zhitao, Wei, Chen, Zhou, Tongxi, Sun, Qingping, Pang, Hui En, Li, Jiaqi, Qian, Oscar, Lin, Zhiqian, Shi, Xuanke, Deng, Kewang, Han, Xiaoyang, Chen, Zukai, Fan, Xiangyu, Deng, Hanming, Lu, Lewei, Pan, Liang, Li, Bo, Liu, Ziwei, Wang, Quan, Lin, Dahua, Yang, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0219 - Scaling Spatial Intelligence with Multimodal Foundation Models]]

## Concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Despite remarkable progress, multimodal foundation models still exhibit surprising deficiencies in
spatial intelligence. In this work, we explore scaling up multimodal foundation models to cultivate
spatial intelligence within the SenseNova-SI family, built upon established multimodal foundations
including visual understanding models (i.e., Qwen3-VL and InternVL3) and unified understanding and
generation models (i.e., Bagel). We take a principled approach to constructing high-performing and
robust spatial intelligence by systematically curating SenseNova-SI-8M: eight million diverse data
samples under a rigorous taxonomy of spatial capabilities. SenseNova-SI demonstrates unprecedented
performance across a broad range of spatial intelligence benchmarks: 68.8% on VSI-Bench, 43.3% on
MMSI, 85.7% on MindCube, 54.7% on ViewSpatial, 47.7% on SITE, 63.9% on BLINK, 55.5% on 3DSR, and
72.0% on EmbSpatial, while maintaining strong general multimodal understanding (e.g., 84.9% on
MMBench-En). More importantly, we analyze the impact of data scaling, discuss early signs of
emergent generalization capabilities enabled by diverse data training, analyze the risk of
overfitting and language shortcuts, present a preliminary study on spatial chain-of-thought
reasoning, and validate the potential downstream application. All newly trained multimodal
foundation models are publicly released.

