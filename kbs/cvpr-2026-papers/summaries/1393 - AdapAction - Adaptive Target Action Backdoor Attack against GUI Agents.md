---
doc_type: short
full_text: sources/1393 - AdapAction - Adaptive Target Action Backdoor Attack against GUI Agents.md
---

# 1393. AdapAction: Adaptive Target Action Backdoor Attack against GUI Agents

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdapAction: Adaptive Target Action Backdoor Attack against GUI Agents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_AdapAction_Adaptive_Target_Action_Backdoor_Attack_against_GUI_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_AdapAction_Adaptive_Target_Action_Backdoor_Attack_against_GUI_Agents_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous Graphical User Interface (GUI) agents powered by Multimodal Large Language Models (MLLMs)
are increasingly vital for complex task automation. However, their capacity for self-driven
decision-making introduces significant, yet underexplored, security risks, among which backdoor
attacks pose a particularly stealthy and high-impact threat. Prior work has shown GUI agents
vulnerable to such attacks, but existing methods rely on static trigger-action mappings that execute
fixed, context-agnostic behaviors, making them highly detectable. To address this limitation, we
introduce **AdapAction**, a novel backdoor attack that subverts the agent's decision-making by
embedding an **adaptive, context-aware policy**. Unlike traditional approaches, AdapAction enables
the agent to autonomously select environmentally coherent malicious actions based on the current GUI
state and user instruction, thereby evading detection while preserving functional utility. Extensive
experiments on the Android-In-The-Zoo (AitZ) and AndroidControl benchmarks show that AdapAction
achieves up to 100% Attack Success Rate (ASR) while preserving benign task utility. More critically,
AdapAction consistently evades a multi-principle-based LLM defense evaluating instruction alignment,
visual coherence, and safety, whereas traditional fixed-action attacks are easily detected. This
resilience stems from AdapAction's contextually grounded malicious actions, which are semantically
and visually indistinguishable from legitimate operations. As a result, AdapAction exhibits
exceptional stealth and poses a significantly greater real-world threat to LLM-powered GUI agents.

## Key concepts

- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1393 - AdapAction - Adaptive Target Action Backdoor Attack against GUI Agents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Baicheng, Zhang, Mingda, Zhang, Min, Li, Haizhou, Wu, Baoyuan

