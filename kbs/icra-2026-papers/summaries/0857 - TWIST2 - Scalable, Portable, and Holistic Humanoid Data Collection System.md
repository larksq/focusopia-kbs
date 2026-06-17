---
doc_type: short
full_text: sources/0857 - TWIST2 - Scalable, Portable, and Holistic Humanoid Data Collection System.md
---

# 0857. TWIST2: Scalable, Portable, and Holistic Humanoid Data Collection System

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TWIST2: Scalable, Portable, and Holistic Humanoid Data Collection System
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.02832v1
- PDF: https://arxiv.org/pdf/2511.02832v1

## Abstract-backed summary

Large-scale data has driven breakthroughs in robotics, from language models to
vision-language-action models in bimanual manipulation. However, humanoid robotics lacks equally
effective data collection frameworks. Existing humanoid teleoperation systems either use decoupled
control or depend on expensive motion capture setups. We introduce TWIST2, a portable, mocap-free
humanoid teleoperation and data collection system that preserves full whole-body control while
advancing scalability. Our system leverages PICO4U VR for obtaining real-time whole-body human
motions, with a custom 2-DoF robot neck (cost around $250) for egocentric vision, enabling holistic
human-to-humanoid control. We demonstrate long-horizon dexterous and mobile humanoid skills and we
can collect 100 demonstrations in 15 minutes with an almost 100% success rate. Building on this
pipeline, we propose a hierarchical visuomotor policy framework that autonomously controls the full
humanoid body based on egocentric vision. Our visuomotor policy successfully demonstrates whole-body
dexterous manipulation and dynamic kicking tasks. The entire system is fully reproducible and
open-sourced at https://yanjieze.com/TWIST2 . Our collected dataset is also open-sourced at
https://twist-data.github.io .

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/language-action|Language Action]]

## Source note

- [[sources/0857 - TWIST2 - Scalable, Portable, and Holistic Humanoid Data Collection System]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yanjie Ze, Siheng Zhao, Weizhuo Wang, Angjoo Kanazawa, Rocky Duan, Pieter Abbeel, Guanya Shi, Jiajun Wu, C. Karen Liu

