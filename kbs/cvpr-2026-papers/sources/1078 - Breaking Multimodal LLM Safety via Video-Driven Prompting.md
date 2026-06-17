---
doc_type: source
venue: CVPR 2026
paper_index: 1078
---

# 1078. Breaking Multimodal LLM Safety via Video-Driven Prompting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Breaking_Multimodal_LLM_Safety_via_Video-Driven_Prompting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Breaking_Multimodal_LLM_Safety_via_Video-Driven_Prompting_CVPR_2026_paper.pdf
- Authors: Wang, Dong, He, Xiangyu, Lyu, Xinqi, Xiao, Bin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1078 - Breaking Multimodal LLM Safety via Video-Driven Prompting]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/safety-alignment|Safety Alignment]]

## Abstract

Multimodal Large Language Models (MLLMs) have achieved remarkable progress in visual reasoning
tasks, serving as the core perception engines for emerging AI agents like OpenClaw. While recent
studies have introduced several effective image-based jailbreak methods, the vulnerabilities
inherent in the video modality remain a largely unexplored frontier. As a pioneering effort to
bridge this critical safety gap, we demonstrate that video-driven jailbreak attacks are
significantly more effective and robust against pre-defined system prompts than their image-based
counterparts. Specifically, we find that simply repeating a harmful image across multiple frames to
construct a video can bypass the safety mechanisms of MLLMs. Our analysis reveals that unsafe videos
are embedded more similarly to safe videos in the model's representation space than individual
harmful images, making them harder to detect. Moreover, videos composed of identical frames are
processed more like static images and are more likely to trigger safety defenses compared to videos
with diverse frames. Motivated by these findings, we propose an algorithm that injects harmful
content into typographic videos by interleaving it with diverse, safety-proximal frames, thereby
evading MLLM safety alignment. Extensive experiments demonstrate that our approach achieves
state-of-the-art jailbreak performance on several widely-used MLLMs (e.g., VideoLLaMA-2, Qwen2.5-VL,
GPT-4.1, and Gemini-2.5) under 16 different safety policies.

