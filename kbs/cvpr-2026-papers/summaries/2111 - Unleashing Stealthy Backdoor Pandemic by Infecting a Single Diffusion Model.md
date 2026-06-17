---
doc_type: short
full_text: sources/2111 - Unleashing Stealthy Backdoor Pandemic by Infecting a Single Diffusion Model.md
---

# 2111. Unleashing Stealthy Backdoor Pandemic by Infecting a Single Diffusion Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unleashing Stealthy Backdoor Pandemic by Infecting a Single Diffusion Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Al_Nahian_Unleashing_Stealthy_Backdoor_Pandemic_by_Infecting_a_Single_Diffusion_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Al_Nahian_Unleashing_Stealthy_Backdoor_Pandemic_by_Infecting_a_Single_Diffusion_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

The remarkable success of modern Deep Neural Networks (DNNs) can be primarily attributed to having
access to compute resources and high-quality labeled data, which is often costly and challenging to
acquire. Recently, text-to-image Diffusion Models (DMs) have emerged as powerful data generators to
augment training datasets. Machine learning practitioners often utilize off-the-shelf third-party
DMs for generating synthetic data without domain-specific expertise or adaptation. Such a practice
leads to a novel and insidious threat: a diffusion model infected with a backdoor can effectively
spread into a large number of downstream models, causing a backdoor pandemic. To achieve this for
the first time, we propose Eidolon, designed and optimized to stealthily transfer the backdoor
injected into a single diffusion model into virtually an unlimited number of downstream models
without any active attacker role in the downstream training tasks. Proposed Eidolon not only makes
the attack stealthier and effective, but it also enforces a strict threat model for injecting a
backdoor into the downstream model compared to conventional backdoor attacks. We propose four
necessary tests that a successful backdoor attack on the diffusion model should pass to cause a
backdoor pandemic. Our evaluation across a wide range of benchmark datasets and model architectures
exhibits that only our attack successfully passes these tests, causing widespread pandemic across
many downstream models. Code is available at https://github.com/ML-Security-Research-LAB/Eidolon

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2111 - Unleashing Stealthy Backdoor Pandemic by Infecting a Single Diffusion Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Al Nahian, Mohaiminul, Almalky, Abeer Matar, Ahmed, Sabbir, Al Arafat, Abdullah, Rizve, Mamshad Nayeem, Rakin, Adnan Siraj

