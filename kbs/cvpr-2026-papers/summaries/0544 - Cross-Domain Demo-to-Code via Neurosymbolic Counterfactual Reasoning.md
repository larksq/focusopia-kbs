---
doc_type: short
full_text: sources/0544 - Cross-Domain Demo-to-Code via Neurosymbolic Counterfactual Reasoning.md
---

# 0544. Cross-Domain Demo-to-Code via Neurosymbolic Counterfactual Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Domain Demo-to-Code via Neurosymbolic Counterfactual Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Cross-Domain_Demo-to-Code_via_Neurosymbolic_Counterfactual_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Cross-Domain_Demo-to-Code_via_Neurosymbolic_Counterfactual_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Vision-Language Models (VLMs) have enabled video-instructed robotic programming,
allowing agents to interpret video demonstrations and generate executable control code. We formulate
video-instructed robotic programming as a cross-domain adaptation problem, where perceptual and
physical differences between demonstration and deployment induce procedural mismatches. However,
current VLMs lack the procedural understanding needed to reformulate causal dependencies and achieve
task-compatible behavior under such domain shifts. We introduce NeSyCR, a neurosymbolic
counterfactual reasoning framework that enables verifiable adaptation of task procedures, providing
a reliable synthesis of code policies. NeSyCR abstracts video demonstrations into symbolic
trajectories that capture the underlying task procedure. Given deployment observations, it derives
counterfactual states that reveal cross-domain incompatibilities. By exploring the symbolic state
space with verifiable checks, NeSyCR proposes procedural revisions that restore compatibility with
the demonstrated procedure. NeSyCR achieves a 31.14% improvement in task success over the strongest
baseline Statler, showing robust cross-domain adaptation across both simulated and real-world
manipulation tasks.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0544 - Cross-Domain Demo-to-Code via Neurosymbolic Counterfactual Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jooyoung, Choi, Wonje, Song, Younguk, Woo, Honguk

