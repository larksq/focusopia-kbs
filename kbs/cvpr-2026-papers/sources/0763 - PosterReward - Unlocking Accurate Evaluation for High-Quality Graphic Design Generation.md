---
doc_type: source
venue: CVPR 2026
paper_index: 763
---

# 0763. PosterReward: Unlocking Accurate Evaluation for High-Quality Graphic Design Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_PosterReward_Unlocking_Accurate_Evaluation_for_High-Quality_Graphic_Design_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_PosterReward_Unlocking_Accurate_Evaluation_for_High-Quality_Graphic_Design_Generation_CVPR_2026_paper.pdf
- Authors: Lai, Jianyu, Chen, Sixiang, Gao, Jialin, Shi, Hengyu, Liu, Zhongying, Zhai, Fuxiang, Luo, Junfeng, Wei, Xiaoming, Wang, Lujia, Zhu, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0763 - PosterReward - Unlocking Accurate Evaluation for High-Quality Graphic Design Generation]]

## Concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent advancements in the text-rendering capabilities of image generation models have made the
end-to-end creation of graphic design content, such as posters, increasingly feasible. However,
existing reward models fall short of accurately assessing design quality, as they primarily focus on
global image aesthetics while overlooking the critical dimensions of typography and layout.
Furthermore, the scarcity of domain-specific preference data remains a significant bottleneck,
limiting the further development of graphic design evaluation and generation. To bridge this gap, we
design an automated pipeline to construct a high-quality dataset of 70k poster preferences by
leveraging the consensus of multiple Multi-modal Large Language Models (MLLMs) to simulate
human-like judgment. Based on this dataset, we propose PosterReward, a reward model specifically
designed for high-precision poster assessment through a cascaded, multi-stage training strategy. We
also provide multiple variants of the model to cater to different application scenarios. Finally, we
introduce PosterRewardBench and PosterBench to evaluate the performance of existing reward models in
poster assessment and the generation capabilities of current text-to-image models in poster
creation, respectively.

