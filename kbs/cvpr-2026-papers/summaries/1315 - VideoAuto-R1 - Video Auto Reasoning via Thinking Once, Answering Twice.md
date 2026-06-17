---
doc_type: short
full_text: sources/1315 - VideoAuto-R1 - Video Auto Reasoning via Thinking Once, Answering Twice.md
---

# 1315. VideoAuto-R1: Video Auto Reasoning via Thinking Once, Answering Twice

**Source type:** CVPR 2026 accepted paper
**Paper title:** VideoAuto-R1: Video Auto Reasoning via Thinking Once, Answering Twice
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_VideoAuto-R1_Video_Auto_Reasoning_via_Thinking_Once_Answering_Twice_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_VideoAuto-R1_Video_Auto_Reasoning_via_Thinking_Once_Answering_Twice_CVPR_2026_paper.pdf

## Abstract-backed summary

Chain-of-thought (CoT) reasoning has emerged as a powerful tool for multimodal large language models
on video understanding tasks. However, its necessity and advantages over direct answering remain
underexplored. In this paper, we first demonstrate that for RL-trained video models, direct
answering often matches or even surpasses CoT performance, despite CoT producing step-by-step
analyses at a higher computational cost. Motivated by this, we propose VideoAuto-R1, a video
understanding framework that adopts a reason-when-necessary strategy. During training, our approach
follows a Thinking Once, Answering Twice paradigm: the model first generates an initial answer, then
performs reasoning, and finally outputs a reviewed answer. Both answers are supervised via
verifiable rewards. During inference, the model uses the confidence score of the initial answer to
determine whether to proceed with reasoning. Across video QA and grounding benchmarks, VideoAuto-R1
achieves state-of-the-art accuracy with significantly improved efficiency, reducing the average
response length by 3.3x, eg., from 149 to just 44 tokens. Moreover, we observe a low rate of
thinking-mode activation on perception-oriented tasks, but a higher rate on reasoning-intensive
tasks. This suggests that explicit language-based reasoning is generally beneficial but not always
necessary.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1315 - VideoAuto-R1 - Video Auto Reasoning via Thinking Once, Answering Twice]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Shuming, Zhuge, Mingchen, Zhao, Changsheng, Chen, Jun, Wu, Lemeng, Liu, Zechun, Zhu, Chenchen, Cai, Zhipeng, Zhou, Chong, Liu, Haozhe, Chang, Ernie, Suri, Saksham, Xu, Hongyu, Qian, Qi, Wen, Wei, Varadarajan, Balakrishnan, Liu, Zhuang, Xu, Hu, Bordes, Florian, Krishnamoorthi, Raghuraman, Ghanem, Bernard, Chandra, Vikas, Xiong, Yunyang

