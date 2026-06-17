---
doc_type: short
full_text: sources/0033 - CONTACT - CONtact-aware TACTile Learning for Robotic Disassembly.md
---

# 0033. CONTACT: CONtact-aware TACTile Learning for Robotic Disassembly

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** CONTACT: CONtact-aware TACTile Learning for Robotic Disassembly
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08560v1
- PDF: https://arxiv.org/pdf/2603.08560v1

## Abstract-backed summary

Robotic disassembly involves contact-rich interactions in which successful manipulation depends not
only on geometric alignment but also on force-dependent state transitions. While vision-based
policies perform well in structured settings, their reliability often degrades in tight-tolerance,
contact-dominated, or deformable scenarios. In this work, we systematically investigate the role of
tactile sensing in robotic disassembly through both simulation and real-world experiments. We
construct five rigid-body disassembly tasks in simulation with increasing geometric constraints and
extraction difficulty. We further design five real-world tasks, including three rigid and two
deformable scenarios, to evaluate contact-dependent manipulation. Within a unified learning
framework, we compare three sensing configurations: Vision Only, Vision + tactile RGB (TacRGB), and
Vision + tactile force field (TacFF). Across both simulation and real-world experiments, TacFF-based
policies consistently achieve the highest success rates, with particularly notable gains in
contact-dependent and deformable settings. Notably, naive fusion of TacRGB and TacFF underperforms
either modality alone, indicating that simple concatenation can dilute task-relevant force
information. Our results show that tactile sensing plays a critical, task-dependent role in robotic
disassembly, with structured force-field representations being particularly effective in
contact-dominated scenarios.

## Key concepts

- [[concepts/adapting-robotic-agents-through|Adapting Robotic Agents Through]]
- [[concepts/adaptive-force-control-contact|Adaptive Force Control Contact]]
- [[concepts/alignment-but-also|Alignment But Also]]
- [[concepts/contact-rich|Contact Rich]]

## Source note

- [[sources/0033 - CONTACT - CONtact-aware TACTile Learning for Robotic Disassembly]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Yosuke Saka, Jyun-Chi Hu, Adeesh Desai, Zhiyuan Zhang, Bihao Zhang, Quan Khanh Luu, Md Rakibul Islam Prince, Minghui Zheng, Yu She

