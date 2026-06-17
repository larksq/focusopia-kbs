---
doc_type: source
venue: CVPR 2026
paper_index: 1688
---

# 1688. Scaling the Long Video Understanding of Multimodal Large Language Models via Visual Memory Mechanism

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Scaling_the_Long_Video_Understanding_of_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Scaling_the_Long_Video_Understanding_of_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf
- Authors: Chen, Tao, Zhang, Kun, Wu, Qiong, Chen, Xiao, Chang, Chao, Sun, Xiaoshuai, Zhou, Yiyi, Ji, Rongrong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1688 - Scaling the Long Video Understanding of Multimodal Large Language Models via Visual Memory Mechanism]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Long video understanding is a key challenge that plagues the advancement of Multimodal Large
language Models (MLLMs). In this paper, we study this problem from the perspective of visual memory
mechanism, and proposed a novel and training-free approach, termed Flexible Memory (FlexMem). In
principle, FlexMem aims to mimic human behavior of video watching, i.e., continually watching video
content and recalling the most relevant memory fragments to answer the question. In this way,
FlexMem can help MLLMs achieve video understanding of infinite lengths, unlike previous methods that
process all video information at once and have input upper-limit. Concretely, FlexMem first consider
the visual KV caches as the memory sources, and realize the effective memory transfer and writing
via a dual-pathway compression design. Afterwards, FlexMem also explores different memory reading
strategies for the diverse video understanding tasks, including the popular streaming one. To
validate FlexMem, we apply it to two popular video-MLLMs, and conduct extensive experiments on five
long video and one streaming video task. The experimental results show that on a single 3090 GPU,
our FlexMem can achieve obvious improvements than existing efficient video understanding methods and
process more than 1k frames, which also helps the base MLLMs achieve comparable or even better
performance than SOTA MLLMs on some benchmarks, e.g. , GPT-4o and Gemini-1.5 Pro. Our code is
released at: https://github.com/city1517/FlexMem.

