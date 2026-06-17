---
doc_type: short
full_text: sources/0874 - SafeDrive - Fine-Grained Safety Reasoning for End-to-End Driving in a Sparse World.md
---

# 0874. SafeDrive: Fine-Grained Safety Reasoning for End-to-End Driving in a Sparse World

**Source type:** CVPR 2026 accepted paper
**Paper title:** SafeDrive: Fine-Grained Safety Reasoning for End-to-End Driving in a Sparse World
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_SafeDrive_Fine-Grained_Safety_Reasoning_for_End-to-End_Driving_in_a_Sparse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_SafeDrive_Fine-Grained_Safety_Reasoning_for_End-to-End_Driving_in_a_Sparse_CVPR_2026_paper.pdf

## Abstract-backed summary

The end-to-end (E2E) paradigm, which maps sensor inputs directly to driving decisions, has recently
attracted significant attention due to its unified modeling capability and scalability. However,
ensuring safety in this unified framework remains one of the most critical challenges. In this work,
we propose SafeDrive, an E2E planning framework designed to perform explicit and interpretable
safety reasoning through a trajectory-conditioned Sparse World Model. SafeDrive comprises two
complementary networks: the Sparse World Network (SWNet) and the Fine-grained Reasoning Network
(FRNet). SWNet constructs trajectory-conditioned sparse worlds that simulate the future behaviors of
critical dynamic agents and road entities, providing interaction-centric representations for
downstream reasoning. FRNet then evaluates agent-specific collision risks and temporal adherence to
drivable regions, enabling precise identification of safety-critical events across future timesteps.
SafeDrive achieves state-of-the-art performance on both open-loop and closed-loop benchmarks. On
NAVSIM, it records a PDMS of 91.6 and an EPDMS of 87.5, with only 61 collisions out of 12,146
scenarios (0.5%). On Bench2Drive, SafeDrive attains a 66.8% driving score.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Source note

- [[sources/0874 - SafeDrive - Fine-Grained Safety Reasoning for End-to-End Driving in a Sparse World]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jungho, Oh, Jiyong, Yu, Seunghoon, Shin, Hongjae, Kwak, Donghyuk, Choi, Jun Won

