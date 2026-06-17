---
doc_type: short
full_text: sources/3586 - WebGym - Scaling Training Environments for Long-Horizon Visual Web Agents with Realistic Tasks.md
---

# 3586. WebGym: Scaling Training Environments for Long-Horizon Visual Web Agents with Realistic Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** WebGym: Scaling Training Environments for Long-Horizon Visual Web Agents with Realistic Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_WebGym_Scaling_Training_Environments_for_Long-Horizon_Visual_Web_Agents_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_WebGym_Scaling_Training_Environments_for_Long-Horizon_Visual_Web_Agents_with_CVPR_2026_paper.pdf

## Abstract-backed summary

We present WebGym, the largest-to-date open-source environment for training realistic visual web
agents. Real websites are non-stationary and diverse, making artificial or small-scale task sets
insufficient for robust policy learning. WebGym contains nearly 300,000 tasks with rubric-based
evaluations across diverse, real-world websites and difficulty levels. We train agents with a simple
reinforcement learning (RL) recipe, which trains on the agent's own interaction traces (rollouts),
using task rewards as feedback to guide learning. To enable scaling RL, we speed up sampling of
trajectories in WebGym by developing a high-throughput asynchronous rollout system, designed
specifically for web agents. Our system achieves a 4-5x rollout speedup compared to naive
implementations. Second, we scale the task set breadth, depth, and size, which results in continued
performance improvement. Fine-tuning a strong base vision-language model, Qwen-3-VL-8B-Instruct, on
WebGym results in an improvement in success rate on an out-of-distribution test set from 26.2% to
42.9%, significantly outperforming agents based on proprietary models such as GPT-4o and
GPT-5-Thinking that achieve 27.1% and 29.8%, respectively. This improvement is substantial because
our test set consists only of tasks on websites never seen during training, unlike many other prior
works on training visual web agents.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3586 - WebGym - Scaling Training Environments for Long-Horizon Visual Web Agents with Realistic Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Hao, Taymanov, Alexey, Zhang, Tong, Kumar, Aviral, Whitehead, Spencer

