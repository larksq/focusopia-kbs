---
doc_type: short
full_text: sources/3691 - POINTS-Long - Adaptive Dual-Mode Visual Reasoning in MLLMs.md
---

# 3691. POINTS-Long: Adaptive Dual-Mode Visual Reasoning in MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** POINTS-Long: Adaptive Dual-Mode Visual Reasoning in MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_POINTS-Long_Adaptive_Dual-Mode_Visual_Reasoning_in_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_POINTS-Long_Adaptive_Dual-Mode_Visual_Reasoning_in_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have recently demonstrated remarkable capabilities in
cross-modal understanding and generation. However, the rapid growth of visual token
sequences--especially in long-video and streaming scenarios--poses a major challenge to their
scalability and real-world deployment. Thus, we introduce POINTS-Long, a native dual-mode MLLM
featuring dynamic visual token scaling inspired by the human visual system. The model supports two
complementary perception modes: focus mode and standby mode, enabling users to dynamically trade off
efficiency and accuracy during inference. On fine-grained visual tasks, the focus mode retains the
optimal performance, while on long-form general visual understanding, the standby mode retains
97.7-99.7% of the original accuracy using only 1/40-1/10th of the visual tokens. Moreover,
POINTS-Long natively supports streaming visual understanding via a dynamically detachable KV-cache
design, allowing efficient maintenance of ultra-long visual memory. Our work provides new insights
into the design of future MLLMs and lays the foundation for adaptive and efficient long-form visual
understanding. Model and code are available at
https://anakin-skywalker-joseph.github.io/POINTS-Long-Webpage.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3691 - POINTS-Long - Adaptive Dual-Mode Visual Reasoning in MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Haicheng, Liu, Yuan, Liu, Yikun, Yu, Zhemeng, Zhao, Zhongyin, You, Yangxiu, Yu, Zilin, Tian, Le, Xiao, Zhou, Zhou, Jie, Xie, Weidi, Wang, Yanfeng

