---
doc_type: source
venue: CVPR 2026
paper_index: 1570
---

# 1570. ProactiveMobile: A Comprehensive Benchmark for Boosting Proactive Intelligence On Mobile Devices

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_ProactiveMobile_A_Comprehensive_Benchmark_for_Boosting_Proactive_Intelligence_On_Mobile_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_ProactiveMobile_A_Comprehensive_Benchmark_for_Boosting_Proactive_Intelligence_On_Mobile_CVPR_2026_paper.pdf
- Authors: Kong, Dezhi, Feng, Zhengzhao, Liang, Qiliang, Wang, Hao, Sun, Haofei, Yang, Changpeng, Li, Yang, Zhou, Peng, Nie, Shuai, Wang, Hongzhen, Zhou, Linfeng, Jia, Hao, Xu, Jiaming, Shi, Runyu, Huang, Ying
- Local PDF: not downloaded

## Linked summary

- [[summaries/1570 - ProactiveMobile - A Comprehensive Benchmark for Boosting Proactive Intelligence On Mobile Devices]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Multimodal large language models (MLLMs) have made significant progress in mobile agent development,
yet their capabilities are predominantly confined to a reactive paradigm, where they merely execute
explicit user commands. The emerging paradigm of proactive intelligence, where agents autonomously
anticipate needs and initiate actions, represents the next frontier for mobile agents. However, its
development is critically bottlenecked by the lack of benchmarks that can address real-world
complexity and enable objective, executable evaluation. To overcome these challenges, we introduce
ProactiveMobile, a comprehensive benchmark designed to systematically advance research in this
domain. ProactiveMobile formalizes the proactive task as inferring latent user intent across four
dimensions of on-device contextual signals and generating an executable function sequence from a
comprehensive function pool of 63 APIs. The benchmark features over 3,660 instances of 14 scenarios
that embrace real-world complexity through multi-answer annotations. To ensure quality, a team of 30
experts conducts a final audit of the benchmark, verifying factual accuracy, logical consistency,
and action feasibility, and correcting non-compliant entries. Extensive experiments demonstrate that
our fine-tuned Qwen2.5-VL-7B-Instruct achieves a success rate of 20.82%, outperforming o1 (17.02%)
and GPT-5 (11.37%). This result indicates that proactivity is a critical competency widely lacking
in current MLLMs, yet it is learnable, emphasizing the importance of the proposed benchmark for
proactivity evaluation. Data and code are available at
https://github.com/xiaomi-research/proactive-mobile.

