---
doc_type: short
full_text: sources/2984 - Batman - Benign Knowledge Alignment Through Malicious Null Space in Federated Backdoor Attack.md
---

# 2984. Batman: Benign Knowledge Alignment Through Malicious Null Space in Federated Backdoor Attack

**Source type:** CVPR 2026 accepted paper
**Paper title:** Batman: Benign Knowledge Alignment Through Malicious Null Space in Federated Backdoor Attack
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Batman_Benign_Knowledge_Alignment_Through_Malicious_Null_Space_in_Federated_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Batman_Benign_Knowledge_Alignment_Through_Malicious_Null_Space_in_Federated_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL), a distributed learning paradigm that enables local training on user-held
data across decentralized devices, is vulnerable to backdoor attacks due to limited visibility into
client updates. Exploiting this opacity, adversaries induce targeted misbehavior on trigger inputs
without affecting overall performance, thereby compromising the trust and integrity of collaborative
training in federated learning systems. Existing federated backdoor attacks mainly concentrate on
benign knowledge alignment on trigger-surface design or representation guidance to evade defense
mechanisms. However, trigger-surface attacks suffer from insufficient alignment, leaving malicious
knowledge distinguishable from benign updates. In contrast, representation-guided attacks attempt to
obscure the boundary between benign and malicious behaviors. Nevertheless, excessive incorporation
of benign knowledge within a shared parameter space leads to over-alignment, ultimately degrading
attack effectiveness. To overcome shared parameter space dilemma in backdoor attack, we propose
Batman, a novel backdoor attack that aligns benign knowledge within the malicious null space, which
effectively decouples malicious space from shared parameter space and enables benign alignment in an
orthogonal direction of this space that does not interfere with the attack effectiveness. To further
enhance stealthiness, we combine both clean and global models to guide the alignment perturbation
within this null space to evade detection. Experiments on four benchmark datasets demonstrate that
Batman consistently achieves strong backdoor performance while remaining stealthy under various
defenses.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/2984 - Batman - Benign Knowledge Alignment Through Malicious Null Space in Federated Backdoor Attack]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Wenwen, Huang, Wenke, Fang, Yiyang, Qu, Wenjie, Zhang, Jiaheng, Ye, Mang

