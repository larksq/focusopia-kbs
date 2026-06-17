---
doc_type: short
full_text: sources/0232 - Towards Motion Turing Test - Evaluating Human-Likeness in Humanoid Robots.md
---

# 0232. Towards Motion Turing Test: Evaluating Human-Likeness in Humanoid Robots

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Motion Turing Test: Evaluating Human-Likeness in Humanoid Robots
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Motion_Turing_Test_Evaluating_Human-Likeness_in_Humanoid_Robots_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Motion_Turing_Test_Evaluating_Human-Likeness_in_Humanoid_Robots_CVPR_2026_paper.pdf

## Abstract-backed summary

Humanoid robots have achieved significant progress in motion generation and control, exhibiting
movements that appear increasingly natural and human-like. Inspired by the Turing Test, we propose
the Motion Turing Test, a framework that evaluates whether human observers can discriminate between
humanoid robot and human poses using only kinematic information. To facilitate this evaluation, we
present the Human-Humanoid Motion (HHMotion) dataset, which consists of 1,000 motion sequences
spanning 15 action categories, performed by 11 humanoid models and 10 human subjects. All motion
sequences are converted into SMPL-X representations to eliminate the influence of visual appearance.
We recruited 30 annotators to rate the human-likeness of each pose on a 0-5 scale, resulting in over
500 hours of annotation. Analysis of the collected data reveals that humanoid motions still exhibit
noticeable deviations from human movements, particularly in dynamic actions such as jumping, boxing,
and running. Building on HHMotion, we formulate a human-likeness evaluation task that aims to
automatically predict human-likeness scores from motion data. Despite recent progress in multimodal
large language models, we find that they remain inadequate for assessing motion human-likeness. To
address this, we propose a simple baseline model and demonstrate that it outperforms several
contemporary LLM-based methods. The dataset, code, and benchmark release publicly at
http://www.lidarhumanmotion.net/mtt/

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0232 - Towards Motion Turing Test - Evaluating Human-Likeness in Humanoid Robots]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Mingzhe, Liu, Mengyin, Wu, Zekai, Lin, Xincheng, Zhang, Junsheng, Yan, Ming, Xie, Zengye, Zhang, Changwang, Wen, Chenglu, Xu, Lan, Shen, Siqi, Wang, Cheng

