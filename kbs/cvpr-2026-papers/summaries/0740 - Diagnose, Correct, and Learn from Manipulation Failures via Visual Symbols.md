---
doc_type: short
full_text: sources/0740 - Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols.md
---

# 0740. Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Diagnose_Correct_and_Learn_from_Manipulation_Failures_via_Visual_Symbols_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Diagnose_Correct_and_Learn_from_Manipulation_Failures_via_Visual_Symbols_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have recently achieved remarkable progress in robotic
manipulation, yet they remain limited in failure diagnosis and learning from failures. Additionally,
existing failure datasets are mostly generated programmatically in simulation, which limits their
generalization to the real world. In light of these, we introduce ViFailback, a framework designed
to diagnose robotic manipulation failures and provide both textual and visual correction guidance.
Our framework utilizes explicit visual symbols to enhance annotation efficiency. We further release
the ViFailback dataset, a large-scale collection of 58,128 Visual Question Answering (VQA) pairs
along with their corresponding 5,202 real-world manipulation trajectories. Based on the dataset, we
establish ViFailback-Bench, a benchmark of 11 fine-grained VQA tasks designed to assess the failure
diagnosis and correction abilities of Vision-Language Models (VLMs), featuring ViFailback-Bench Lite
for closed-ended and ViFailback-Bench Hard for open-ended evaluation. To demonstrate the
effectiveness of our framework, we built the ViFailback-8B VLM, which not only achieves significant
overall performance improvement on ViFailback-Bench but also generates visual symbols for corrective
action guidance. Finally, by integrating ViFailback-8B with a VLA model, we conduct real-world
robotic experiments demonstrating its ability to assist the VLA model in recovering from failures.
Project page: https://x1nyuzhou.github.io/vifailback.github.io/

## Key concepts

- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0740 - Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Xianchao, Zhou, Xinyu, Li, Youcheng, Shi, Jiayou, Li, Tianle, Chen, Liangming, Ren, Lei, Li, Yong-Lu

