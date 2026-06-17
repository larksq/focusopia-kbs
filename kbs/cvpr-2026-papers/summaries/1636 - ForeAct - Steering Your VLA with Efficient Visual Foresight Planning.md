---
doc_type: short
full_text: sources/1636 - ForeAct - Steering Your VLA with Efficient Visual Foresight Planning.md
---

# 1636. ForeAct: Steering Your VLA with Efficient Visual Foresight Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ForeAct: Steering Your VLA with Efficient Visual Foresight Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_ForeAct_Steering_Your_VLA_with_Efficient_Visual_Foresight_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_ForeAct_Steering_Your_VLA_with_Efficient_Visual_Foresight_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models convert high-level language instructions into concrete,
executable actions, a task that is especially challenging in open-world environments. We present
Visual Foresight Planning (ForeAct), a general and efficient planner that guides a VLA step-by-step
using imagined future observations and subtask descriptions. With an imagined future observation,
the VLA can focus on visuo-motor inference rather than high-level semantic reasoning, leading to
improved accuracy and generalization. Our planner comprises a highly efficient foresight image
generation module that predicts a high-quality 640x480 future observation from the current visual
input and language instruction within only 0.33s on an H100 GPU, together with a vision-language
model that reasons over the task and produces subtask descriptions for both the generator and the
VLA. Importantly, state-of-the-art VLAs can integrate our planner seamlessly by simply augmenting
their visual inputs, without any architectural modification. The foresight generator is pretrained
on over 1 million multi-task, cross-embodiment episodes, enabling it to learn robust embodied
dynamics. We evaluate our framework on a benchmark that consists of 11 diverse, multi-step
real-world tasks. It achieves an average success rate of 87.4%, demonstrating a +40.9% absolute
improvement over the \pi_0 baseline (46.5%) and a +30.3% absolute improvement over \pi_0 augmented
with textual subtask guidance (57.1%).

## Key concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1636 - ForeAct - Steering Your VLA with Efficient Visual Foresight Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhuoyang, Yang, Shang, Hu, Qinghao, Huang, Luke J., Hou, James, Sun, Yufei, Lu, Yao, Han, Song

